import { Link } from "react-router-dom"

const badge = {
  Draft: "bg-slate-100 text-slate-600",
  Submitted: "bg-blue-50 text-blue-700",
  Published: "bg-emerald-50 text-emerald-700"
}

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block bg-white border border-slate-200 rounded-3xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl no-underline"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-semibold text-xl text-slate-900 group-hover:text-slate-700 transition">
            {product.name}
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            {product.category}
          </p>
        </div>

        <span className={`text-xs font-medium px-3 py-1 rounded-full ${badge[product.status]}`}>
          {product.status}
        </span>
      </div>

      <div className="mt-6 text-sm text-slate-600 space-y-3">
        <p>
          <span className="text-slate-400 block text-xs mb-1">Producer</span>
          {product.producer}
        </p>

        <p>
          <span className="text-slate-400 block text-xs mb-1">Last updated</span>
          {product.updatedAt}
        </p>
      </div>
    </Link>
  )
}
