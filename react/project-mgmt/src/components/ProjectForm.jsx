
import React, { useEffect, useState } from "react";
import {
    FaSave,
    FaTimes,
    FaProjectDiagram
} from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { ToastContainer } from "react-toastify/unstyled";
import { createNewProject } from "../API/projectApi";

const initialForm = {
    ProjectName: "",
    Details: "",
    startDate: "",
    EndDate: "",
    priority: "Medium",
    Department: "Backend",
    status: "Pending"
};

function ProjectForm({ project, onSubmit, onCancel }) {

    const [formData, setFormData] = useState(initialForm);
    const [errors, setErrors] = useState({});

    const location = useLocation()
    const uniDepartments = location.state


    // Load project data while editing
    useEffect(() => {
        if (project) {
            setFormData({
                ...initialForm,
                ...project
            });
        } else {
            setFormData(initialForm);
        }
        setErrors({});
    }, [project]);

    // Handle input changes
    function handleChange(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    // Validate form
    function validateForm() {
        let newErrors = {};

        if (!formData.ProjectName.trim()) {
            newErrors.ProjectName = "Project name is required";
        }

        if (!formData.Details.trim()) {
            newErrors.Details = "Project details are required";
        }

        if (!formData.startDate) {
            newErrors.startDate = "Start date is required";
        }

        if (!formData.EndDate) {
            newErrors.EndDate = "End date is required";
        }

        if (
            formData.startDate &&
            formData.EndDate &&
            formData.EndDate < formData.startDate
        ) {
            newErrors.EndDate = "End date must be after start date";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    // Submit form
    async function handleSubmit(e) {
        e.preventDefault();

        if (!validateForm()) return;

        const res = await createNewProject(formData)
        // toast(res.data)
        alert(res)
        onSubmit(formData);
    }

    return (
        <div className="container w-50 mt-5">
        <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
                <h5 className="mb-0">
                    <FaProjectDiagram className="me-2" />
                    {project ? "Edit Project" : "Create New Project"}
                </h5>
            </div>

            <div className="card-body p-4">
                <form onSubmit={handleSubmit}>

                    <div className="row">

                        {/* Project Name */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Project Name *
                            </label>

                            <input
                                type="text"
                                name="ProjectName"
                                className={`form-control ${
                                    errors.ProjectName ? "is-invalid" : ""
                                }`}
                                placeholder="Enter project name"
                                value={formData.ProjectName}
                                onChange={handleChange}
                            />

                            <div className="invalid-feedback">
                                {errors.ProjectName}
                            </div>
                        </div>

                        {/* Department */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Department *
                            </label>

                            <select
                                name="Department"
                                className="form-select"
                                value={formData.Department}
                                onChange={handleChange}
                            >
                                <option value="">Select Department</option>
                                {uniDepartments.map((dept)=>(
                                <option value={dept}>{dept}</option>

                                ))}
                            </select>
                        </div>

                        {/* Details */}
                        <div className="col-12 mb-3">
                            <label className="form-label">
                                Project Details *
                            </label>

                            <textarea
                                name="Details"
                                className={`form-control ${
                                    errors.Details ? "is-invalid" : ""
                                }`}
                                rows="3"
                                placeholder="Enter project details"
                                value={formData.Details}
                                onChange={handleChange}
                            />

                            <div className="invalid-feedback">
                                {errors.Details}
                            </div>
                        </div>

                        {/* Start Date */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Start Date *
                            </label>

                            <input
                                type="date"
                                name="startDate"
                                className={`form-control ${
                                    errors.startDate ? "is-invalid" : ""
                                }`}
                                value={formData.startDate}
                                onChange={handleChange}
                            />

                            <div className="invalid-feedback">
                                {errors.startDate}
                            </div>
                        </div>

                        {/* End Date */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                End Date *
                            </label>

                            <input
                                type="date"
                                name="EndDate"
                                className={`form-control ${
                                    errors.EndDate ? "is-invalid" : ""
                                }`}
                                value={formData.EndDate}
                                onChange={handleChange}
                            />

                            <div className="invalid-feedback">
                                {errors.EndDate}
                            </div>
                        </div>

                        {/* Priority */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Priority
                            </label>

                            <select
                                name="priority"
                                className="form-select"
                                value={formData.priority}
                                onChange={handleChange}
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                                <option value="Critical">Critical</option>
                            </select>
                        </div>

                        {/* Status */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label">
                                Status
                            </label>

                            <select
                                name="status"
                                className="form-select"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Pending">Pending</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Completed">Completed</option>
                                <option value="On Hold">On Hold</option>
                            </select>
                        </div>

                    </div>

                    <hr />

                    {/* Buttons */}
                    <div className="d-flex justify-content-end gap-2">

                        <Link
                            className="btn btn-secondary"
                            to='/'
    >
                            <FaTimes className="me-2" />
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            <FaSave className="me-2" />
                            {project ? "Update Project" : "Create Project"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
        <ToastContainer />
        </div>
    );
}

export default ProjectForm;
