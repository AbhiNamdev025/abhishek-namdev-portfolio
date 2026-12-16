import Portfolio from "@/components/portfolio/Portfolio"
import { PORTFOLIO_DATA } from "@/data/portfolio"

export default function App() {
  return <Portfolio {...PORTFOLIO_DATA} />
}
