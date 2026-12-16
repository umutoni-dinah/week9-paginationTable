import { useUsers } from "./features/users/queries";
import { useTableParams } from "./hooks/useTableParams";

function App() {
  const [params, updateParams] = useTableParams();
  const { data, isPending, isError, error } = useUsers(params);
  if (isPending) return <p>Loading members…</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <main style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <h1>Abanyamuryango</h1>
      <p>Members directory</p>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: 16,
          }}
        >
          <thead>
            <tr>
              {["Name", "Email", "Phone", "Age", "Gender", "Company"].map(
                (heading) => (
                  <th
                    key={heading}
                    style={{
                      borderBottom: "2px solid #ddd",
                      padding: 12,
                      textAlign: "left",
                    }}
                  >
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>

          <tbody>
            {data.users.map((user) => (
              <tr key={user.id}>
                <td style={cellStyle}>
                  {user.firstName} {user.lastName}
                </td>
                <td style={cellStyle}>{user.email}</td>
                <td style={cellStyle}>{user.phone}</td>
                <td style={cellStyle}>{user.age}</td>
                <td style={cellStyle}>{user.gender}</td>
                <td style={cellStyle}>{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div
        style={{ marginTop: 16, display: "flex", gap: 8, alignItems: "center" }}
      >
        <label>
          Members per page:{" "}
          <select
            value={params.pageSize}
            onChange={(event) =>
              updateParams({ pageSize: Number(event.target.value) })
            }
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </label>
        <button
          onClick={() => updateParams({ page: Math.max(1, params.page - 1) })}
          disabled={params.page === 1}
        >
          Previous
        </button>

        <span>
          Page {params.page} of {Math.ceil(data.total / params.pageSize)}
        </span>

        <button
          onClick={() => updateParams({ page: params.page + 1 })}
          disabled={params.page >= Math.ceil(data.total / params.pageSize)}
        >
          Next
        </button>
      </div>
    </main>
  );
}

const cellStyle = {
  borderBottom: "1px solid #eee",
  padding: 12,
  textAlign: "left",
};

export default App;
