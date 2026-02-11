import { useEffect, useState } from "react"
import { products } from "../data/products"
import ProductCard from "../components/ProductCard"
import Skeleton from "../components/Skeleton"
import EmptyState from "../components/EmptyState"

export default function ProductList() {
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("")
  const [sort, setSort] = useState("date")

  useEffect(() => {
    setTimeout(() => setLoading(false), 800)
  }, [])

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) &&
    (status ? p.status === status : true)
  )

  filtered.sort((a, b) =>
    sort === "name"
      ? a.name.localeCompare(b.name)
      : new Date(b.updatedAt) - new Date(a.updatedAt)
  )

  return (
    <div className="max-w-7xl mx-auto px-10 py-14">

      <div className="mb-12">
        <h1 className="text-4xl font-semibold tracking-tight">
          Product disclosures
        </h1>
        <p className="text-slate-500 mt-2 max-w-xl">
          A structured, transparent view of producer-declared product information.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-white p-5 rounded-2xl border shadow-sm">
        <input
          placeholder="Search disclosures..."
          className="px-4 py-2 w-64 border rounded-lg"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select className="px-4 py-2 border rounded-lg">
          <option>All categories</option>
          <option>Packaging</option>
          <option>Consumer Goods</option>
        </select>

        <select className="px-4 py-2 border rounded-lg" onChange={e => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          <option>Draft</option>
          <option>Submitted</option>
          <option>Published</option>
        </select>

        <select className="px-4 py-2 border rounded-lg" onChange={e => setSort(e.target.value)}>
          <option value="date">Sort by last updated</option>
          <option value="name">Sort by name</option>
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {loading && [...Array(6)].map((_, i) => <Skeleton key={i} />)}
        {!loading && filtered.length === 0 && <EmptyState />}
        {!loading && filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
