"use client"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Edit2 } from "lucide-react"

export interface JobPosting {
  id: string
  title: string
  department: string
  description: string
  qualifications: string[]
  salary: string
  deadline: string
  createdAt: string
}

const initialJobs: JobPosting[] = [
  {
    id: "1",
    title: "HR Officer",
    department: "hrm",
    description: "Manage recruitment and HR operations",
    qualifications: ["Bachelor's degree in HR", "2+ years experience", "Proficient in MS Office"],
    salary: "₱25,000 - ₱35,000",
    deadline: "2025-12-31",
    createdAt: "2025-01-01",
  },
  {
    id: "2",
    title: "Administrative Assistant",
    department: "hrm",
    description: "Support HR department with administrative tasks",
    qualifications: ["High school graduate", "Strong organizational skills"],
    salary: "₱15,000 - ₱20,000",
    deadline: "2025-12-31",
    createdAt: "2025-01-01",
  },
]

export default function HiringPage() {
  const params = useParams()
  const [jobs, setJobs] = useState<JobPosting[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    qualifications: "",
    salary: "",
    deadline: "",
  })

  useEffect(() => {
    const stored = localStorage.getItem("jobs_data")
    if (stored) {
      setJobs(JSON.parse(stored))
    } else {
      setJobs(initialJobs)
      localStorage.setItem("jobs_data", JSON.stringify(initialJobs))
    }
  }, [])

  useEffect(() => {
    if (jobs.length > 0) {
      localStorage.setItem("jobs_data", JSON.stringify(jobs))
    }
  }, [jobs])

  const handleAddJob = () => {
    if (!formData.title || !formData.description) return

    const newJob: JobPosting = {
      id: Date.now().toString(),
      title: formData.title,
      department: (params.department as string).toLowerCase(),
      description: formData.description,
      qualifications: formData.qualifications.split(",").map((q) => q.trim()),
      salary: formData.salary,
      deadline: formData.deadline,
      createdAt: new Date().toISOString().split("T")[0],
    }

    setJobs([...jobs, newJob])
    setFormData({
      title: "",
      description: "",
      qualifications: "",
      salary: "",
      deadline: "",
    })
    setShowForm(false)
  }

  const handleDeleteJob = (id: string) => {
    setJobs(jobs.filter((job) => job.id !== id))
  }

  return (
    <div className="p-8 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Hiring Management</h1>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus className="w-4 h-4" />
          Post New Job
        </Button>
      </div>

      {/* Add Job Form */}
      {showForm && (
        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Post New Job Opening</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="Job Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <Input
              placeholder="Salary Range"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
            />
          </div>
          <textarea
            placeholder="Job Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-2 border rounded-lg min-h-24"
          />
          <Input
            placeholder="Qualifications (comma-separated)"
            value={formData.qualifications}
            onChange={(e) => setFormData({ ...formData, qualifications: e.target.value })}
          />
          <Input
            type="date"
            placeholder="Application Deadline"
            value={formData.deadline}
            onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
          />
          <div className="flex gap-2">
            <Button onClick={handleAddJob}>Post Job</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Job Listings */}
      <div className="grid gap-4">
        {jobs.length === 0 ? (
          <Card className="p-6 text-center text-muted-foreground">No job postings yet</Card>
        ) : (
          jobs.map((job) => (
            <Card key={job.id} className="p-6 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">{job.title}</h3>
                  <p className="text-sm text-muted-foreground">{job.salary}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setEditingId(job.id)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDeleteJob(job.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <p className="text-sm">{job.description}</p>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-semibold">Qualifications:</p>
                <ul className="list-disc list-inside text-sm space-y-1">
                  {job.qualifications.map((qual, idx) => (
                    <li key={idx}>{qual}</li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-muted-foreground">Deadline: {job.deadline}</p>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
