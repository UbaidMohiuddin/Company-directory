import React, { useState } from "react";

import {
  Typography,
  Table,
  TableHead,
  TableCell,
  Box,
  TableBody,
  TableRow,
  Paper,
  TableContainer,
  Avatar,
  Chip,
  Link,
  TablePagination,
  TextField,
  Select,
  MenuItem,
  Button,
} from "@mui/material";

import companies from "../data/Companies.json";

const CompanyTable = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [companyList, setCompanyList] = useState(companies);
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [sortby, setSortBy] = useState("");

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleRowsChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    const filteredItems = companies.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase()),
    );

    setCompanyList(filteredItems);
    console.log(filteredItems);
  };

  const locations = [...new Set(companies.map((item) => item.location))];

  const industries = [...new Set(companies.map((item) => item.industry))];

  const handleLocationFilter = (e) => {
    const selectedLocation = e.target.value;

    setLocation(selectedLocation);

    if (selectedLocation === "") {
      setCompanyList(companies);
      return;
    }

    const filtered = companies.filter(
      (item) => item.location === selectedLocation,
    );

    setCompanyList(filtered);
  };

  const handleIndustryFilter = (e) => {
    const selectedIndustry = e.target.value;

    setIndustry(selectedIndustry);

    let filtered = companies;

    if (location !== "") {
      filtered = filtered.filter((item) => item.location === location);
    }

    if (selectedIndustry !== "") {
      filtered = filtered.filter((item) => item.industry === selectedIndustry);
    }

    setCompanyList(filtered);
  };

  const handleSort = (e) => {
    const value = e.target.value;

    setSortBy(value);

    const sorted = [...companyList].sort((a, b) => {
      if (value === "asc") {
        return a.name.localeCompare(b.name);
      }

      return b.name.localeCompare(a.name);
    });
    setCompanyList(sorted);
  };

  //clear filters
  const handleClearFilters = () => {
    setIndustry("");
    setLocation("");
    setSortBy("");
    setSearchQuery("");
    setCompanyList(companies);
    setPage(0);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f5f7fb",
        p: 4,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          mb: 4,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: "#1e293b",
            }}
          >
            Companies Directory
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#64748b",
              mt: 1,
            }}
          >
            Discover top companies across industries
          </Typography>
        </Box>

        <Chip
          label={`${companies.length} Companies`}
          color="primary"
          sx={{
            fontWeight: 600,
            px: 1,
          }}
        />
      </Box>

      {/* Search Section */}
      {/* Filters Section */}
      <Box
        sx={{
          mb: 4,
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          p: 3,
          borderRadius: 4,
          backgroundColor: "background.paper",
          boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        }}
      >
        {/* Search */}
        <TextField
          label="Search Company"
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={handleSearch}
          sx={{
            minWidth: {
              xs: "100%",
              sm: 280,
            },

            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              backgroundColor: "background.default",
            },
          }}
        />

        {/* Industry Filter */}
        <Select
          size="small"
          displayEmpty
          value={industry}
          onChange={handleIndustryFilter}
          MenuProps={{
            PaperProps: {
              sx: {
                maxHeight: 220,
              },
            },
          }}
          sx={{
            minWidth: 220,
            borderRadius: 3,
            backgroundColor: "background.default",
          }}
        >
          <MenuItem value="">All Industries</MenuItem>

          {industries.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </Select>

        {/* Location Filter */}
        <Select
          size="small"
          displayEmpty
          value={location}
          onChange={handleLocationFilter}
          MenuProps={{
            PaperProps: {
              sx: {
                maxHeight: 220,
              },
            },
          }}
          sx={{
            minWidth: 220,
            borderRadius: 3,
            backgroundColor: "background.default",
          }}
        >
          <MenuItem value="">All Locations</MenuItem>

          {locations.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </Select>
        <Select
          size="small"
          value={sortby}
          onChange={handleSort}
          displayEmpty
          sx={{
            minWidth: 200,
            height: 42,
            borderRadius: 3,
          }}
        >
          <MenuItem value="">Sort By</MenuItem>

          <MenuItem value="asc">A-Z</MenuItem>

          <MenuItem value="desc">Z-A</MenuItem>
        </Select>

        {(searchQuery || location || industry || sortby) && (
          <Button
            variant="contained"
            color="error"
            onClick={handleClearFilters}
            sx={{
              height: 42,
              borderRadius: 3,
              textTransform: "none",
              px: 3,
              fontWeight: 600,
            }}
          >
            Clear Filters
          </Button>
        )}
      </Box>

      {/* Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          border: "1px solid #e2e8f0",
        }}
      >
        <Table>
          {/* Table Head */}
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#111827",
              }}
            >
              <TableCell sx={headCellStyle}>#</TableCell>
              <TableCell sx={headCellStyle}>Company</TableCell>
              <TableCell sx={headCellStyle}>Industry</TableCell>
              <TableCell sx={headCellStyle}>Location</TableCell>
              <TableCell sx={headCellStyle}>Employees</TableCell>
              <TableCell sx={headCellStyle}>Website</TableCell>
            </TableRow>
          </TableHead>

          {/* Table Body */}
          <TableBody>
            {companyList.length > 0 ? (
              companyList
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((company, index) => (
                  <TableRow
                    key={company.id}
                    hover
                    sx={{
                      transition: "0.3s",

                      "&:hover": {
                        backgroundColor: "#f1f5f9",
                      },
                    }}
                  >
                    <TableCell>{page * rowsPerPage + index + 1}</TableCell>

                    {/* Company Info */}
                    <TableCell>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                        }}
                      >
                        <Avatar
                          src={company.logo}
                          alt={company.name}
                          sx={{
                            width: 45,
                            height: 45,
                          }}
                        />

                        <Box>
                          <Typography
                            variant="subtitle1"
                            sx={{
                              fontWeight: 600,
                              color: "text.primary",
                            }}
                          >
                            {company.name}
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{
                              color: "text.secondary",
                            }}
                          >
                            ID: {company.id}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>

                    {/* Industry */}
                    <TableCell>
                      <Chip
                        label={company.industry}
                        size="small"
                        sx={{
                          backgroundColor: "#e0f2fe",
                          color: "#0369a1",
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>

                    {/* Location */}
                    <TableCell>{company.location}</TableCell>

                    {/* Employees */}
                    <TableCell>{company.employees}+</TableCell>

                    {/* Website */}
                    <TableCell>
                      <Link
                        href={company.website}
                        target="_blank"
                        underline="none"
                        sx={{
                          fontWeight: 600,
                        }}
                      >
                        Visit
                      </Link>
                    </TableCell>
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                  sx={{
                    py: 6,
                  }}
                >
                  <Typography
                    variant="h6"
                    color="error"
                    sx={{
                      fontWeight: 600,
                    }}
                  >
                    No Companies Found
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 1,
                    }}
                  >
                    Try changing your filters or search query.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        <TablePagination
          component="div"
          count={companyList.length}
          page={page}
          onPageChange={handlePageChange}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleRowsChange}
          rowsPerPageOptions={[5, 10, 15]}
        />
      </TableContainer>
    </Box>
  );
};

/* Header Cell Styling */
const headCellStyle = {
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "15px",
};

export default CompanyTable;
