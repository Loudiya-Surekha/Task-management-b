import { supabase } from "../db/supabase.js";
import { classifyTask } from "../services/classification.service.js";
import { v4 as uuidv4 } from "uuid";

export const createTask = async (req, res) => {
  try {
    const { title, description, due_date, assigned_to } = req.body;

    if (!title || !description) {
      return res.status(400).json({ 
        success: false,
        error: "Title and description are required" 
      });
    }

    const classification = classifyTask(`${title} ${description}`);

    // Generate a proper UUID v4
    const taskId = uuidv4();

    const task = {
      id: taskId,
      title,
      description,
      category: classification.category,
      priority: classification.priority,
      extracted_entities: classification.extracted_entities || [],
      suggested_actions: classification.suggested_actions || [],
      status: "pending",
      due_date: due_date || null,
      assigned_to: assigned_to || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase.from("tasks").insert(task).select().single();

    if (error) {
      console.error("Supabase error:", error);
      return res.status(500).json({ 
        success: false,
        error: `Database error: ${error.message}` 
      });
    }

    res.status(201).json({
      success: true,
      data: data || task
    });
  } catch (error) {
    console.error("Create task error:", error);
    res.status(500).json({ 
      success: false,
      error: "Internal server error: " + error.message 
    });
  }
};

export const getTasks = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase error:", error);
      return res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }

    res.json({
      success: true,
      data: data || []
    });
  } catch (error) {
    console.error("Get tasks error:", error);
    res.status(500).json({ 
      success: false,
      error: "Internal server error: " + error.message 
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid task ID format. Must be a valid UUID."
      });
    }

    const updates = {
      ...req.body,
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("tasks")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Supabase error:", error);
      return res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }

    if (!data) {
      return res.status(404).json({
        success: false,
        error: "Task not found"
      });
    }

    res.json({
      success: true,
      data
    });
  } catch (error) {
    console.error("Update task error:", error);
    res.status(500).json({ 
      success: false,
      error: "Internal server error: " + error.message 
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return res.status(400).json({
        success: false,
        error: "Invalid task ID format. Must be a valid UUID."
      });
    }

    const { error } = await supabase.from("tasks").delete().eq("id", id);

    if (error) {
      console.error("Supabase error:", error);
      return res.status(500).json({ 
        success: false,
        error: error.message 
      });
    }

    res.json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    console.error("Delete task error:", error);
    res.status(500).json({ 
      success: false,
      error: "Internal server error: " + error.message 
    });
  }
};