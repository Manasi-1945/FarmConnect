import Issue from "../models/Issue.js";

// REPORT PROBLEM (Farmer "Update Problem" flow)
export const createIssue = async (req, res) => {
  try {
    const { title, category, description, priority, order } = req.body;
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required"
      });
    }

    const issue = await Issue.create({
      reportedBy: req.user._id,
      order: order || null,
      title: title.trim(),
      category: category || "other",
      description: description.trim(),
      priority: priority || "medium"
    });

    res.status(201).json({
      success: true,
      message: "Problem reported successfully",
      issue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// GET MY REPORTED ISSUES
export const getMyIssues = async (req, res) => {
  try {
    const filter =
      req.user.role === "admin" ? {} : { reportedBy: req.user._id };

    const issues = await Issue.find(filter)
      .populate("reportedBy", "name email role")
      .populate("order", "dealId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: issues.length,
      issues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};

// UPDATE ISSUE STATUS (Admin)
export const updateIssueStatus = async (req, res) => {
  try {
    const { status, resolutionNote } = req.body;
    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      {
        ...(status && { status }),
        ...(resolutionNote !== undefined && { resolutionNote })
      },
      { new: true, runValidators: true }
    );

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: "Issue not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Issue updated",
      issue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message
    });
  }
};
