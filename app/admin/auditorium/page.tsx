"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface Auditorium {
  _id: string;
  code: string;
  color: string;
  available: boolean;
  capacity?: number;
  building?: string;
  floor?: string;
}

export default function AuditoriumManagement() {
  const [adminUser, setAdminUser] = useState<any>(null)
  const [stats, setStats] = useState({ admin: 0, lecturer: 0, students: 0 });
  const [auditoriumList, setAuditoriumList] = useState<Auditorium[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentAuditorium, setCurrentAuditorium] = useState<Auditorium | null>(null);
  const [formData, setFormData] = useState({
    code: "",
    building: "",
    floor: "",
    capacity: "",
    color: "bg-red-500",
    available: true,
  });

  useEffect(() => {
    fetchAuditoriums();
    fetchStats();


       const userId = localStorage.getItem("loggedInUserId")
    if (userId) {
      fetch(`/api/users/${userId}`)
        .then((res) => res.json())
        .then(setAdminUser)
        .catch(console.error)
    }
  }, []);

  const fetchAuditoriums = async () => {
    try {
      const res = await axios.get("/api/auditoriums");
      setAuditoriumList(res.data);
    } catch (err) {
      console.error("Error fetching auditoriums:", err);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await axios.get("/api/dashboard/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    const actualValue = name === "available" ? value === "true" : value;
    setFormData((prev) => ({ ...prev, [name]: actualValue }));
  };

  const handleSubmit = async () => {
    try {
      if (isEditing && currentAuditorium) {
        await axios.put(`/api/auditoriums/${currentAuditorium._id}`, {
          ...formData,
          capacity: parseInt(formData.capacity),
        });
      } else {
        await axios.post("/api/auditoriums", {
          ...formData,
          capacity: parseInt(formData.capacity),
        });
      }
      await fetchAuditoriums();
      resetForm();
    } catch (err) {
      console.error("Error saving auditorium:", err);
    }
  };

  const handleEdit = (auditorium: Auditorium) => {
    setIsEditing(true);
    setCurrentAuditorium(auditorium);
    setFormData({
      code: auditorium.code,
      building: auditorium.building || "",
      floor: auditorium.floor || "",
      capacity: auditorium.capacity?.toString() || "",
      color: auditorium.color,
      available: auditorium.available,
    });
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`/api/auditoriums/${id}`);
      fetchAuditoriums();
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentAuditorium(null);
    setFormData({
      code: "",
      building: "",
      floor: "",
      capacity: "",
      color: "bg-red-500",
      available: true,
    });
  };

  return (
    <div>
      {/* Dashboard */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-orange-500">DASHBOARD</h1>
        <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-col md:flex-row md:items-center md:space-x-8">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">USER:</span>
                <span className="font-medium">{adminUser?.firstName} {adminUser?.surname || "Admin"}</span>
              </div>
              <div className="flex items-center space-x-2">
            
              </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-4 md:gap-8">
              <div className="flex items-center space-x-2">
               
              </div>
              <div className="flex items-center space-x-2">
               
              </div>
              <div className="flex items-center space-x-2">
                
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Auditorium Management */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-orange-500">AUDITORIUM MANAGEMENT</h2>
      </div>

      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-gray-600">Total Auditoriums: {auditoriumList.length}</p>
          <p className="text-gray-600">Available: {auditoriumList.filter((a) => a.available).length}</p>
        </div>

        <Dialog
          onOpenChange={(open) => {
            if (!open) resetForm();
          }}
        >
          <DialogTrigger asChild>
            <Button className="bg-gray-900 text-white hover:bg-gray-800">
              <Plus className="mr-2 h-4 w-4" />
              Add Auditorium
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{isEditing ? "Edit Auditorium" : "Add New Auditorium"}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="code">Auditorium Code</Label>
                  <Input
                    id="code"
                    name="code"
                    placeholder="e.g. A-37"
                    value={formData.code}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="capacity">Capacity</Label>
                  <Input
                    id="capacity"
                    name="capacity"
                    type="number"
                    placeholder="e.g. 100"
                    value={formData.capacity}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="building">Building</Label>
                  <Input
                    id="building"
                    name="building"
                    placeholder="e.g. A"
                    value={formData.building}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="floor">Floor</Label>
                  <Input
                    id="floor"
                    name="floor"
                    placeholder="e.g. 3"
                    value={formData.floor}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="color">Color Code</Label>
                  <Select value={formData.color} onValueChange={(value) => handleSelectChange("color", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bg-red-500">Red</SelectItem>
                      <SelectItem value="bg-green-800">Green</SelectItem>
                      <SelectItem value="bg-blue-500">Blue</SelectItem>
                      <SelectItem value="bg-yellow-500">Yellow</SelectItem>
                      <SelectItem value="bg-purple-500">Purple</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="available">Availability</Label>
                  <Select
                    value={formData.available ? "true" : "false"}
                    onValueChange={(value) => handleSelectChange("available", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select availability" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="true">Available</SelectItem>
                      <SelectItem value="false">Not Available</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button onClick={handleSubmit}>{isEditing ? "Update" : "Create"}</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Auditorium Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Building</TableHead>
              <TableHead>Floor</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>Color</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {auditoriumList.map((auditorium) => (
              <TableRow key={auditorium._id}>
                <TableCell className="font-medium">{auditorium.code}</TableCell>
                <TableCell>{auditorium.building}</TableCell>
                <TableCell>{auditorium.floor}</TableCell>
                <TableCell>{auditorium.capacity}</TableCell>
                <TableCell>
                  <div className={`${auditorium.color} h-6 w-6 rounded-full`}></div>
                </TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      auditorium.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}
                  >
                    {auditorium.available ? "Available" : "Not Available"}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Dialog
                    onOpenChange={(open) => {
                      if (!open) resetForm();
                    }}
                  >
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm" className="mr-2" onClick={() => handleEdit(auditorium)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Edit Auditorium</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="code">Auditorium Code</Label>
                            <Input
                              id="code"
                              name="code"
                              placeholder="e.g. A-37"
                              value={formData.code}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="capacity">Capacity</Label>
                            <Input
                              id="capacity"
                              name="capacity"
                              type="number"
                              placeholder="e.g. 100"
                              value={formData.capacity}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="building">Building</Label>
                            <Input
                              id="building"
                              name="building"
                              placeholder="e.g. A"
                              value={formData.building}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="floor">Floor</Label>
                            <Input
                              id="floor"
                              name="floor"
                              placeholder="e.g. 3"
                              value={formData.floor}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="color">Color Code</Label>
                            <Select value={formData.color} onValueChange={(value) => handleSelectChange("color", value)}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select color" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="bg-red-500">Red</SelectItem>
                                <SelectItem value="bg-green-800">Green</SelectItem>
                                <SelectItem value="bg-blue-500">Blue</SelectItem>
                                <SelectItem value="bg-yellow-500">Yellow</SelectItem>
                                <SelectItem value="bg-purple-500">Purple</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="available">Availability</Label>
                            <Select
                              value={formData.available ? "true" : "false"}
                              onValueChange={(value) => handleSelectChange("available", value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Select availability" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="true">Available</SelectItem>
                                <SelectItem value="false">Not Available</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <DialogClose asChild>
                          <Button onClick={handleSubmit}>Update</Button>
                        </DialogClose>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    onClick={() => handleDelete(auditorium._id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
