import { useState } from "react"
import { useUsers } from "./features/users/queries"
import { useTableParams } from "./hooks/useTableParams"
import { useDebounce } from "./hooks/useDebounce"

function App() {
  const [params, updateParams] = useTableParams()
  const [searchText, setSearchText] = useState(params.q)
  const debouncedSearch = useDebounce(searchText, 400)

  const queryParams = { ...params, q: debouncedSearch }
  const { data, isPending, isError, error, isFetching } = useUsers(queryParams)

  function handleSearchChange(event) {
    const value = event.target.value
    setSearchText(value)
    updateParams({ gender: "", q: value })
  }

  function clearFilters() {
    setSearchText("")
    updateParams({ q: "", gender: "" })
  }

  function toggleSort(field) {
    updateParams({
      sortBy: field,
      order: params.sortBy === field && params.order === "asc" ? "desc" : "asc",
    })
  }

  function sortIndicator(field) {
    if (params.sortBy !== field) return "↕"
    return params.order === "asc" ? "↑" : "↓"
  }

  if (isPending) {
    return (
      <main style={mainStyle}>
        <h1>Abanyamuryango</h1>
        <p>Loading members…</p>
        <div style={{ overflowX: "auto" }}>
          <table style={tableStyle}>
            <thead>
              <tr>
                {["Name", "Email", "Phone", "Age", "Gender", "Company"].map((heading) => (
                  <th key={heading} style={headerStyle}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: params.pageSize }, (_, row) => (
                <tr key={row}>
                  {Array.from({ length: 6 }, (_, cell) => (
                    <td key={cell} style={cellStyle}><span className="skeleton" /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    )
  }

  if (isError) {
    return (
      <main style={mainStyle}>
        <h1>Abanyamuryango</h1>
        <p role="alert">Could not load members: {error.message}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </main>
    )
  }

  const totalPages = Math.max(1, Math.ceil(data.total / params.pageSize))
  const firstMember = data.total === 0 ? 0 : (params.page - 1) * params.pageSize + 1
  const lastMember = Math.min(params.page * params.pageSize, data.total)

  return (
    <main style={mainStyle}>
      <h1>Abanyamuryango</h1>
      <p>Members directory</p>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 16 }}>
        <label>
          Search:{" "}
          <input
            type="search"
            value={searchText}
            onChange={handleSearchChange}
            placeholder="Search members"
          />
        </label>

        <label>
          Gender:{" "}
          <select
            value={params.gender}
            onChange={(event) => {
              setSearchText("")
              updateParams({ gender: event.target.value, q: "" })
            }}
          >
            <option value="">All</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </label>
      </div>

      {params.gender && (
        <p>Search and gender filter are applied separately by this API.</p>
      )}

      <p>
        Showing {firstMember}–{lastMember} of {data.total} members
        {debouncedSearch && ` for "${debouncedSearch}"`}
        {isFetching && <span style={{ marginLeft: 8 }}>Updating…</span>}
      </p>

      <div style={{ overflowX: "auto" }}>
        <table style={{ ...tableStyle, opacity: isFetching ? 0.6 : 1 }}>
          <thead>
            <tr>
              <SortableHeader label="Name" field="firstName" params={params} onSort={toggleSort} indicator={sortIndicator} sticky />
              <th style={headerStyle}>Email</th>
              <th style={headerStyle}>Phone</th>
              <SortableHeader label="Age" field="age" params={params} onSort={toggleSort} indicator={sortIndicator} />
              <th style={headerStyle}>Gender</th>
              <th style={headerStyle}>Company</th>
            </tr>
          </thead>
          <tbody>
            {data.users.length === 0 ? (
              <tr>
                <td style={cellStyle} colSpan="6">
                  <p>No members found.</p>
                  <button onClick={clearFilters}>Clear search and filters</button>
                </td>
              </tr>
            ) : (
              data.users.map((user) => (
                <tr key={user.id}>
                  <td style={{ ...cellStyle, ...stickyCellStyle }}>
                    {user.firstName} {user.lastName}
                  </td>
                  <td style={cellStyle}>{user.email}</td>
                  <td style={cellStyle}>{user.phone}</td>
                  <td style={cellStyle}>{user.age}</td>
                  <td style={cellStyle}>{user.gender}</td>
                  <td style={cellStyle}>{user.company.name}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 16, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <label>
          Members per page:{" "}
          <select
            value={params.pageSize}
            onChange={(event) => updateParams({ pageSize: Number(event.target.value) })}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </label>
        <button onClick={() => updateParams({ page: Math.max(1, params.page - 1) })} disabled={params.page === 1}>
          Previous
        </button>
        <span>Page {params.page} of {totalPages}</span>
        <button onClick={() => updateParams({ page: params.page + 1 })} disabled={params.page >= totalPages}>
          Next
        </button>
      </div>
    </main>
  )
}

function SortableHeader({ label, field, params, onSort, indicator, sticky = false }) {
  const ariaSort =
    params.sortBy !== field ? "none" : params.order === "asc" ? "ascending" : "descending"

  return (
    <th
      style={sticky ? { ...headerStyle, ...stickyHeaderStyle } : headerStyle}
      aria-sort={ariaSort}
    >
      <button onClick={() => onSort(field)}>{label} {indicator(field)}</button>
    </th>
  )
}

const mainStyle = { padding: 24, fontFamily: "Arial, sans-serif" }
const tableStyle = { width: "100%", minWidth: 850, borderCollapse: "collapse", marginTop: 16 }
const headerStyle = { borderBottom: "2px solid #ddd", padding: 12, textAlign: "left" }
const cellStyle = { borderBottom: "1px solid #eee", padding: 12, textAlign: "left" }
const stickyHeaderStyle = { position: "sticky", left: 0, zIndex: 2, background: "white" }
const stickyCellStyle = { position: "sticky", left: 0, zIndex: 1, background: "white" }

export default App