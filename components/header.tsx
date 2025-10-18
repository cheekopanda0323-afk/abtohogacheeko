import Link from "next/link"

export function Header() {
  return (
    <header className="bg-[#1A1A1A] border-b border-[#5A4A4A] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-[#FFD700] rounded-lg flex items-center justify-center font-bold text-black">
            ⛏
          </div>
          <h1 className="text-2xl font-bold text-white">Minecraft Tier List</h1>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-gray-300 hover:text-[#FFD700] transition-colors font-medium">
            Home
          </Link>
          <Link href="/tierlist" className="text-gray-300 hover:text-[#FFD700] transition-colors font-medium">
            Tier List
          </Link>
        </nav>
      </div>
    </header>
  )
}
