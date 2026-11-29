const express = require("express");
const router = express.Router()
const task = require('../Schema/SchemaTask')
// const tasks = []

// get all tasks 
const getTasks = async (req, res) => {
    try {
        const tasks = await task.find()
        res.status(200).json({
            success: true,
            message: "Get all tasks",
            data: tasks
        })
    }
    catch (err) {
        res.status(404).json({
            success: false,
            message: "tasks could not find !",
            err: err.message
        })
    }
}

// get one task using id 
const getOne = async (req, res) => {
    try {
        const data = await task.findById(req.params.id)
        res.status(200).json({
            success: true,
            message: "Get one tasks",
            data: data
        })
    }
    catch (err) {
        res.status(404).json({
            success: false,
            message: "One task not find....!",
            err: err.message
        })
    }
}

// tasks create
const createTask = async (req, res) => {
    try {
        const postTasks = await task.create(req.body)
        res.status(201).json({
            success: true,
            message: "Tasks create",
            data: postTasks
        })
    }
    catch (err) {
        res.status(402).json({
            success: false,
            message: "tasks not found",
            err: err.message
        })
    }
}

// task update 
const updatetask = async (req, res) => {
    try {
        const changeTask = await task.findByIdAndUpdate
            (req.params.id, req.body, { new: true })
        res.status(201).json({
            success: true,
            message: "Tasks changed",
            data: changeTask
        })
    }
    catch (err) {
        res.status(402).json({
            success: false,
            message: "tasks not found and update",
            err: err.message
        })
    }
}

// task delete
const deleteTask = async (req, res) => {
    try {
        const deteDelete = await task.findByIdAndDelete
            (req.params.id)
        res.status(201).json({
            success: true,
            message: "Tasks Deleted successfully",
        })
    }
    catch (err) {
        res.status(402).json({
            success: false,
            message: "Check error task not deleted",
            err: err.message
        })
    }
}

module.exports = { createTask, getTasks, getOne, updatetask, deleteTask }