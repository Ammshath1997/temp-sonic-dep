"use client"

//temp comment

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Users, Edit, Trash2 } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: string
  brand?: string
  store?: string
  status: "Active" | "Inactive"
  lastLogin: string
}

export default function PortfolioManagement() {
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "Andy Johnson",
      email: "andy@sonic.com",
      role: "Sonic Admin", // renamed from Super Admin to Sonic Admin
      status: "Active",
      lastLogin: "2 hours ago",
    },
    {
      id: "2",
      name: "Sarah Wilson",
      email: "sarah@chevrolet.com",
      role: "Brand Admin",
      brand: "Chevrolet",
      status: "Active",
      lastLogin: "1 day ago",
    },
    {
      id: "3",
      name: "Mike Chen",
      email: "mike@chevrolet-ny.com",
      role: "Store Admin",
      brand: "Chevrolet",
      store: "New York",
      status: "Active",
      lastLogin: "3 hours ago",
    },
    {
      id: "5",
      name: "Tom Davis",
      email: "tom@ford-chicago.com",
      role: "Store User",
      brand: "Ford",
      store: "Chicago",
      status: "Inactive",
      lastLogin: "2 days ago",
    },
  ])

  const [isAddUserOpen, setIsAddUserOpen] = useState(false)
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "",
    brand: "",
    store: "",
  })

  const handleAddUser = () => {
    if (newUser.name && newUser.email && newUser.role) {
      const user: User = {
        id: Date.now().toString(),
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        brand: newUser.brand || undefined,
        store: newUser.store || undefined,
        status: "Active",
        lastLogin: "Just now",
      }
      setUsers([...users, user])
      setNewUser({ name: "", email: "", role: "", brand: "", store: "" })
      setIsAddUserOpen(false)
    }
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "Sonic Admin": // updated from Super Admin to Sonic Admin
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "Brand Admin":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Store Admin":
        return "bg-emerald-100 text-emerald-800 border-emerald-200"
      case "Store User":
        return "bg-slate-100 text-slate-800 border-slate-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    return status === "Active"
      ? "bg-emerald-100 text-emerald-800 border-emerald-200"
      : "bg-red-100 text-red-800 border-red-200"
  }

  const shouldShowBrandField = () => {
    return ["Brand Admin", "Store Admin", "Store User"].includes(newUser.role) // removed Brand User from condition
  }

  const shouldShowStoreField = () => {
    return ["Store Admin", "Store User"].includes(newUser.role)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Application Management
          </h1>
          <p className="text-slate-600 mt-1">
            Manage users and their access permissions
          </p>
        </div>
        <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add New User
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={newUser.name}
                  onChange={(e) =>
                    setNewUser({ ...newUser, name: e.target.value })
                  }
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <Label htmlFor="role">Role</Label>
                <Select
                  value={newUser.role}
                  onValueChange={(value) =>
                    setNewUser({
                      ...newUser,
                      role: value,
                      brand: "",
                      store: "",
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sonic Admin">Sonic Admin</SelectItem>{" "}
                    {/* renamed from Super Admin */}
                    <SelectItem value="Brand Admin">Brand Admin</SelectItem>
                    <SelectItem value="Store Admin">Store Admin</SelectItem>
                    <SelectItem value="Store User">Store User</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {shouldShowBrandField() && (
                <div>
                  <Label htmlFor="brand">Brand</Label>
                  <Select
                    value={newUser.brand}
                    onValueChange={(value) =>
                      setNewUser({ ...newUser, brand: value, store: "" })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select brand" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Chevrolet">Chevrolet</SelectItem>
                      <SelectItem value="Ford">Ford</SelectItem>
                      <SelectItem value="Toyota">Toyota</SelectItem>
                      <SelectItem value="Honda">Honda</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              {shouldShowStoreField() && (
                <div>
                  <Label htmlFor="store">Store</Label>
                  <Select
                    value={newUser.store}
                    onValueChange={(value) =>
                      setNewUser({ ...newUser, store: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select store" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="New York">New York</SelectItem>
                      <SelectItem value="Chicago">Chicago</SelectItem>
                      <SelectItem value="Los Angeles">Los Angeles</SelectItem>
                      <SelectItem value="Miami">Miami</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setIsAddUserOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddUser}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Add User
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
            <p className="text-xs text-slate-600">Active users in system</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sonic Admins</CardTitle>{" "}
            {/* renamed from Super Admins */}
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.filter((u) => u.role === "Sonic Admin").length}
            </div>{" "}
            {/* updated filter condition */}
            <p className="text-xs text-slate-600">System administrators</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Brand Admins</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.filter((u) => u.role === "Brand Admin").length}
            </div>
            <p className="text-xs text-slate-600">Brand managers</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Store Users</CardTitle>
            <Users className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {users.filter((u) => u.role.includes("Store")).length}
            </div>
            <p className="text-xs text-slate-600">Store level access</p>
          </CardContent>
        </Card>
      </div>

      {/* Users Table */}
      <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-slate-200/60 shadow-lg shadow-slate-200/50 overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-slate-50 to-blue-50/50 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-800">User Management</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-50 to-blue-50/50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Role
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Brand
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Store
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-bold text-slate-800">
                  Last Login
                </th>
                <th className="px-6 py-4 text-center text-sm font-bold text-slate-800">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr
                  key={user.id}
                  className={`border-b border-slate-100 hover:bg-slate-50/50 transition-colors ${
                    index % 2 === 0 ? "bg-white" : "bg-slate-50/30"
                  }`}
                >
                  <td className="px-6 py-4 text-sm text-slate-800 font-medium">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-800">
                    {user.email}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(
                        user.role
                      )}`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-800">
                    {user.brand || "-"}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-800">
                    {user.store || "-"}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                        user.status
                      )}`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {user.lastLogin}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0 bg-transparent"
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 bg-transparent"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
