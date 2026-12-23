
"use client";

import { useState } from "react";
import {
  Search,
  MapPin,
  Briefcase,
  Building2,
  Clock,
  ArrowRight,
  Users,
  TrendingUp,
} from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore, India",
    type: "Full Time",
    salary: "₹8-12 LPA",
    category: "Technology",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "Adobe",
    location: "Pune, India",
    type: "Full Time",
    salary: "₹6-10 LPA",
    category: "Design",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "Deloitte",
    location: "Mumbai, India",
    type: "Full Time",
    salary: "₹5-9 LPA",
    category: "Analytics",
    color: "bg-green-100 text-green-700",
  },
  {
    id: 4,
    title: "Python Developer",
    company: "Infosys",
    location: "Hyderabad, India",
    type: "Remote",
    salary: "₹7-11 LPA",
    category: "Technology",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 5,
    title: "Digital Marketing Executive",
    company: "Amazon",
    location: "Delhi, India",
    type: "Full Time",
    salary: "₹4-7 LPA",
    category: "Marketing",
    color: "bg-orange-100 text-orange-700",
  },
  {
    id: 6,
    title: "HR Executive",
    company: "TCS",
    location: "Nagpur, India",
    type: "Full Time",
    salary: "₹3-5 LPA",
    category: "HR",
    color: "bg-pink-100 text-pink-700",
  },
];

const categories = [
  "All",
  "Technology",
  "Design",
  "Analytics",
  "Marketing",
  "HR",
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesLocation = job.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesCategory =
      category === "All" || job.category === category;

    return matchesSearch && matchesLocation && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <nav className="bg-white border-b px-6 md:px-16 py-5 flex justify-between items-center">
        <a href="#" className="text-2xl font-extrabold text-indigo-600">
          CareerHub<span className="text-slate-900">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#home" className="hover:text-indigo-600">Home</a>
          <a href="#jobs" className="hover:text-indigo-600">Find Jobs</a>
          <a href="#categories" className="hover:text-indigo-600">Categories</a>
          <a href="#about" className="hover:text-indigo-600">About</a>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => alert("Candidate login coming soon!")}
            className="hidden sm:block px-5 py-2 text-indigo-600 font-semibold"
          >
            Login
          </button>
          <button
            onClick={() => alert("Recruiter registration coming soon!")}
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
          >
            Post a Job
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="bg-indigo-950 text-white px-6 md:px-16 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block bg-indigo-800 text-indigo-200 px-4 py-2 rounded-full text-sm mb-6">
            Your next opportunity starts here
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Find Your Dream Job.
            <br />
            <span className="text-indigo-400">Build Your Future.</span>
          </h1>

          <p className="text-indigo-200 mt-6 max-w-2xl mx-auto text-lg">
            Discover exciting career opportunities, connect with leading
            companies, and take the next step in your professional journey.
          </p>

          {/* Search */}
          <div className="bg-white rounded-xl p-3 mt-10 max-w-4xl mx-auto flex flex-col md:flex-row gap-3">
            <div className="flex items-center gap-3 flex-1 px-3">
              <Search className="text-indigo-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Job title or company"
                className="w-full text-slate-900 outline-none py-3"
              />
            </div>

            <div className="flex items-center gap-3 flex-1 px-3 border-t md:border-t-0 md:border-l">
              <MapPin className="text-indigo-500" />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location"
                className="w-full text-slate-900 outline-none py-3"
              />
            </div>

            <button
              onClick={() =>
                document.getElementById("jobs")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700"
            >
              Search Jobs
            </button>
          </div>

          <p className="text-indigo-300 mt-5 text-sm">
            Popular: Developer, Designer, Data Analyst, Marketing
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="max-w-6xl mx-auto px-6 md:px-16 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "500+", label: "Active Jobs", icon: Briefcase },
            { number: "200+", label: "Companies", icon: Building2 },
            { number: "10K+", label: "Candidates", icon: Users },
            { number: "95%", label: "Success Rate", icon: TrendingUp },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-xl p-6 shadow-sm text-center">
              <item.icon className="mx-auto text-indigo-600 mb-3" size={28} />
              <h2 className="text-3xl font-bold">{item.number}</h2>
              <p className="text-slate-500 mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="max-w-6xl mx-auto px-6 md:px-16 py-10">
        <div className="mb-7">
          <p className="text-indigo-600 font-semibold">EXPLORE CAREERS</p>
          <h2 className="text-3xl font-bold mt-2">Browse Job Categories</h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => {
                setCategory(item);
                document.getElementById("jobs")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className={`px-6 py-3 rounded-lg border font-medium ${
                category === item
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white hover:border-indigo-500"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* Job Listings */}
      <section id="jobs" className="max-w-6xl mx-auto px-6 md:px-16 py-12">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
          <div>
            <p className="text-indigo-600 font-semibold">OPPORTUNITIES</p>
            <h2 className="text-3xl font-bold mt-2">Featured Jobs</h2>
          </div>
          <span className="text-slate-500 self-end">
            {filteredJobs.length} jobs found
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white p-6 rounded-xl border hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start">
                <div className={`p-4 rounded-xl ${job.color}`}>
                  <Building2 size={28} />
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Active
                </span>
              </div>

              <h3 className="text-xl font-bold mt-5">{job.title}</h3>
              <p className="text-indigo-600 font-medium mt-1">{job.company}</p>

              <div className="flex flex-wrap gap-4 text-sm text-slate-500 mt-5">
                <span className="flex items-center gap-1">
                  <MapPin size={16} /> {job.location}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase size={16} /> {job.type}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={16} /> {job.salary}
                </span>
              </div>

              <div className="flex justify-between items-center border-t mt-6 pt-5">
                <span className="text-sm text-slate-500">{job.category}</span>
                <button
                  onClick={() => alert(`You selected ${job.title} at ${job.company}.`)}
                  className="flex items-center gap-2 text-indigo-600 font-semibold hover:gap-3 transition-all"
                >
                  View Details <ArrowRight size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl">
            <Search className="mx-auto text-slate-400" size={40} />
            <h3 className="font-bold text-xl mt-4">No jobs found</h3>
            <p className="text-slate-500 mt-2">Try another search or category.</p>
          </div>
        )}
      </section>

      {/* Recruiter CTA */}
      <section id="about" className="px-6 md:px-16 py-16">
        <div className="max-w-6xl mx-auto bg-indigo-600 text-white rounded-2xl p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Looking for the Right Talent?
          </h2>
          <p className="text-indigo-100 mt-4 max-w-xl mx-auto">
            Connect with talented candidates and find the right people
            for your organization.
          </p>
          <button
            onClick={() => alert("Recruiter registration coming soon!")}
            className="mt-7 bg-white text-indigo-700 px-8 py-3 rounded-lg font-bold hover:bg-indigo-50"
          >
            Start Hiring <ArrowRight className="inline ml-2" size={18} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 px-6 md:px-16 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white">CareerHub.</h2>
            <p className="mt-2 text-sm">
              Connecting talent with opportunities.
            </p>
          </div>
          <p className="text-sm self-center">
            © 2026 CareerHub. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
