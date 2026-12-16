const FIELDS =
  "firstName,lastName,email,phone,age,gender,company,address"

export async function fetchUsers({
  page = 1,
  pageSize = 10,
  sortBy,
  order = "asc",
  q = "",
  gender = "",
}) {
  const params = new URLSearchParams({
    limit: String(pageSize),
    skip: String((page - 1) * pageSize),
    select: FIELDS,
  })

  let endpoint = "https://dummyjson.com/users"

  if (q) {
    endpoint = "https://dummyjson.com/users/search"
    params.set("q", q)
  } else if (gender) {
    endpoint = "https://dummyjson.com/users/filter"
    params.set("key", "gender")
    params.set("value", gender)
  }

  if (sortBy) {
    params.set("sortBy", sortBy)
    params.set("order", order)
  }

  const response = await fetch(`${endpoint}?${params}`)

  if (!response.ok) {
    throw new Error("Could not load members. Please try again.")
  }

  return response.json()
}