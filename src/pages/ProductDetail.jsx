import { useParams, Link } from "react-router-dom"
import { products } from "../data/products"

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)

  if (!product) return <div className="p-10">Disclosure not found.</div>

  return (
    <div className="max-w-5xl mx-auto px-10 py-14">

      <Link to="/" className="text-sm text-blue-600 hover:underline">
        ← Back to disclosures
      </Link>

      <h1 className="text-4xl font-semibold tracking-tight mt-4">
        {product.name}
      </h1>
      <p className="text-slate-500">{product.category}</p>

      <div className="bg-white border rounded-2xl p-6 mt-10">
        <h2 className="font-semibold text-lg">Disclosure summary</h2>

        <div className="grid md:grid-cols-3 gap-6 mt-4 text-sm">
          <p><span className="text-slate-400">Declared by</span><br />{product.declaredBy}</p>
          <p><span className="text-slate-400">Declared on</span><br />{product.declaredOn}</p>
          <p><span className="text-slate-400">Evidence attached</span><br />{product.evidenceCount}</p>
        </div>
      </div>

      <div className="bg-white border rounded-2xl p-6 mt-6">
        <h2 className="font-semibold text-lg">Version history</h2>

        <ul className="mt-4 space-y-3 text-sm">
          {product.versions.map(v => (
            <li key={v.version} className="flex justify-between border-b pb-2">
              <span>{v.version}</span>
              <span className="text-slate-500">{v.date}</span>
              <span className="text-slate-400">{v.status}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 p-5 bg-slate-50 border-l-4 border-slate-400 rounded text-sm text-slate-600">
        This page presents producer-declared information; it is not certification or verification.
      </div>

    </div>
  )
}
