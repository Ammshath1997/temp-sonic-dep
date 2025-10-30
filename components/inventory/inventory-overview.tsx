"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Car, Search, Filter, Download } from "lucide-react"

const inventoryData = [
  {
    id: 1,
    status: "LIVE",
    stockNumber: "TPS447515",
    vin: "WPOAG2Y19PS447515",
    year: 2023,
    make: "Porsche",
    model: "Taycan",
    trim: "GTS",
    color: "Gray",
    miles: 9938,
    price: 94996,
    dateInStock: "2/1/2025",
  },
  {
    id: 2,
    status: "LIVE",
    stockNumber: "BSC120649",
    vin: "WBA3D0G05SCT20649",
    year: 2025,
    make: "BMW",
    model: "4 Series",
    trim: "430i",
    color: "Gray",
    miles: 14111,
    price: 51496,
    dateInStock: "3/23/2025",
  },
  {
    id: 3,
    status: "LIVE",
    stockNumber: "SNA645608",
    vin: "4JGFB4FB7NA645608",
    year: 2022,
    make: "Mercedes-Benz",
    model: "GLE",
    trim: "GLE 350",
    color: "Gray",
    miles: 42888,
    price: 38496,
    dateInStock: "3/24/2025",
  },
  {
    id: 4,
    status: "SOLD",
    stockNumber: "AUD789012",
    vin: "WAUZZZ8V8KA789012",
    year: 2024,
    make: "Audi",
    model: "Q7",
    trim: "Premium Plus",
    color: "Black",
    miles: 15234,
    price: 67890,
    dateInStock: "1/15/2025",
  },
  {
    id: 5,
    status: "PENDING",
    stockNumber: "LEX456789",
    vin: "JTHBK1GG8L2456789",
    year: 2023,
    make: "Lexus",
    model: "RX",
    trim: "350 F Sport",
    color: "White",
    miles: 8765,
    price: 58900,
    dateInStock: "2/28/2025",
  },
  {
    id: 6,
    status: "TRANSIT",
    stockNumber: "CAD234567",
    vin: "1GYS4GKJ8NR234567",
    year: 2024,
    make: "Cadillac",
    model: "Escalade",
    trim: "Premium Luxury",
    color: "Silver",
    miles: 12456,
    price: 89750,
    dateInStock: "3/10/2025",
  },
  {
    id: 7,
    status: "LIVE",
    stockNumber: "VOL345678",
    vin: "YV4A22PK8N1345678",
    year: 2024,
    make: "Volvo",
    model: "XC90",
    trim: "T6 Momentum",
    color: "Blue",
    miles: 9876,
    price: 62340,
    dateInStock: "2/14/2025",
  },
  {
    id: 8,
    status: "SOLD",
    stockNumber: "INF567890",
    vin: "JNKCV54E98M567890",
    year: 2023,
    make: "Infiniti",
    model: "QX80",
    trim: "Luxe",
    color: "Red",
    miles: 18900,
    price: 71200,
    dateInStock: "1/22/2025",
  },
  {
    id: 9,
    status: "LIVE",
    stockNumber: "ACU678901",
    vin: "19UDE2F85PA678901",
    year: 2024,
    make: "Acura",
    model: "MDX",
    trim: "Technology",
    color: "Gray",
    miles: 11234,
    price: 54890,
    dateInStock: "3/5/2025",
  },
  {
    id: 10,
    status: "PENDING",
    stockNumber: "GEN789012",
    vin: "KMHL14JA8PA789012",
    year: 2023,
    make: "Genesis",
    model: "GV70",
    trim: "3.5T Sport",
    color: "Black",
    miles: 7654,
    price: 59990,
    dateInStock: "2/18/2025",
  },
  {
    id: 11,
    status: "TRANSIT",
    stockNumber: "JEE890123",
    vin: "1C4RJFAG8NC890123",
    year: 2024,
    make: "Jeep",
    model: "Grand Cherokee",
    trim: "Limited",
    color: "Green",
    miles: 13567,
    price: 48750,
    dateInStock: "3/12/2025",
  },
  {
    id: 12,
    status: "LIVE",
    stockNumber: "LIN901234",
    vin: "5LM5J7WC8NGL01234",
    year: 2024,
    make: "Lincoln",
    model: "Navigator",
    trim: "Reserve",
    color: "White",
    miles: 6789,
    price: 82450,
    dateInStock: "2/25/2025",
  },
  {
    id: 13,
    status: "SOLD",
    stockNumber: "RAN012345",
    vin: "SALGS2SE8PA012345",
    year: 2023,
    make: "Land Rover",
    model: "Range Rover Sport",
    trim: "HSE",
    color: "Silver",
    miles: 16890,
    price: 95600,
    dateInStock: "1/8/2025",
  },
  {
    id: 14,
    status: "LIVE",
    stockNumber: "MAS123456",
    vin: "ZAM57RTA8N1123456",
    year: 2024,
    make: "Maserati",
    model: "Levante",
    trim: "GT",
    color: "Blue",
    miles: 4321,
    price: 87900,
    dateInStock: "3/1/2025",
  },
  {
    id: 15,
    status: "PENDING",
    stockNumber: "BEN234567",
    vin: "WDC0G4KB8NF234567",
    year: 2024,
    make: "Mercedes-Benz",
    model: "G-Class",
    trim: "G 550",
    color: "Black",
    miles: 8901,
    price: 142500,
    dateInStock: "2/12/2025",
  },
]

export default function InventoryOverview() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [makeFilter, setMakeFilter] = useState("all")
  const [filteredInventory, setFilteredInventory] = useState(inventoryData)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 6

  useEffect(() => {
    let filtered = inventoryData

    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.vin.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.stockNumber.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((item) => item.status.toLowerCase() === statusFilter.toLowerCase())
    }

    if (makeFilter !== "all") {
      filtered = filtered.filter((item) => item.make.toLowerCase() === makeFilter.toLowerCase())
    }

    setFilteredInventory(filtered)
    setCurrentPage(1)
  }, [searchTerm, statusFilter, makeFilter])

  const totalPages = Math.ceil(filteredInventory.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = filteredInventory.slice(startIndex, endIndex)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const formatMiles = (miles: number) => {
    return new Intl.NumberFormat("en-US").format(miles)
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status.toUpperCase()) {
      case "LIVE":
        return "bg-green-100 text-green-700 border-green-200"
      case "SOLD":
        return "bg-red-100 text-red-700 border-red-200"
      case "PENDING":
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
      case "TRANSIT":
        return "bg-blue-100 text-blue-700 border-blue-200"
      default:
        return "bg-slate-100 text-slate-700 border-slate-200"
    }
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  return (
    <Card className="border-slate-200 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
          <Car className="h-5 w-5 text-blue-600" />
          Current Inventory Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search and Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by VIN, Make, Model..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border border-slate-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px] border-slate-300">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="live">Live</SelectItem>
                <SelectItem value="sold">Sold</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="transit">Transit</SelectItem>
              </SelectContent>
            </Select>

            <Select value={makeFilter} onValueChange={setMakeFilter}>
              <SelectTrigger className="w-[140px] border-slate-300">
                <SelectValue placeholder="All Makes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Makes</SelectItem>
                <SelectItem value="porsche">Porsche</SelectItem>
                <SelectItem value="bmw">BMW</SelectItem>
                <SelectItem value="mercedes-benz">Mercedes-Benz</SelectItem>
                <SelectItem value="audi">Audi</SelectItem>
                <SelectItem value="lexus">Lexus</SelectItem>
                <SelectItem value="cadillac">Cadillac</SelectItem>
                <SelectItem value="volvo">Volvo</SelectItem>
                <SelectItem value="infiniti">Infiniti</SelectItem>
                <SelectItem value="acura">Acura</SelectItem>
                <SelectItem value="genesis">Genesis</SelectItem>
                <SelectItem value="jeep">Jeep</SelectItem>
                <SelectItem value="lincoln">Lincoln</SelectItem>
                <SelectItem value="land rover">Land Rover</SelectItem>
                <SelectItem value="maserati">Maserati</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50 bg-transparent">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/60 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Stock #
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    VIN
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Year
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Make
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Model
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Trim
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Color
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Miles
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    Date In Stock
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {currentItems.map((item, index) => (
                  <tr
                    key={item.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                    }`}
                  >
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusBadgeColor(
                          item.status,
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-slate-900">{item.stockNumber}</td>
                    <td className="px-4 py-3 text-sm text-slate-600 font-mono">{item.vin}</td>
                    <td className="px-4 py-3 text-sm text-slate-900">{item.year}</td>
                    <td className="px-4 py-3 text-sm text-slate-900">{item.make}</td>
                    <td className="px-4 py-3 text-sm text-slate-900">{item.model}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{item.trim}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{item.color}</td>
                    <td className="px-4 py-3 text-sm text-slate-900">{formatMiles(item.miles)}</td>
                    <td className="px-4 py-3 text-sm font-semibold text-slate-900">{formatPrice(item.price)}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{item.dateInStock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer Summary and Pagination */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
          <div className="text-sm text-slate-600">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredInventory.length)} of {filteredInventory.length}{" "}
            vehicles | Last updated: 2 hours ago
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Previous
              </Button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePageChange(page)}
                  className={
                    currentPage === page
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-300 text-slate-700 hover:bg-slate-50"
                  }
                >
                  {page}
                </Button>
              ))}

              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
