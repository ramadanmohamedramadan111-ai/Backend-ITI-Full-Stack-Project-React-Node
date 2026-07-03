const Note = require("../models/Note");

const getNotes = async (req, res) => {
  try {
    const { search, category, status, sortBy, page, limit } = req.query;

    const query = { userId: req.user._id };

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (category) {
      query.category = category;
    }

    if (status) {
      query.status = status;
    }

    let sortOption = { createdAt: -1 };

    if (sortBy === "oldest") {
      sortOption = { createdAt: 1 };
    }

    if (sortBy === "title") {
      sortOption = { title: 1 };
    }

    const currentPage = parseInt(page) || 1;
    const pageSize = parseInt(limit) || 10;
    const skip = (currentPage - 1) * pageSize;

    const notes = await Note.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(pageSize);

    const totalNotes = await Note.countDocuments(query);

    res.status(200).json({
      notes,
      totalNotes,
      totalPages: Math.ceil(totalNotes / pageSize),
      currentPage
    });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    res.status(200).json(note);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, content, category, tags, status, isPinned } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const note = await Note.create({
      title,
      content,
      category,
      tags,
      status,
      isPinned,
      userId: req.user._id
    });

    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

const updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    const { title, content, category, tags, status, isPinned } = req.body;

    note.title = title !== undefined ? title : note.title;
    note.content = content !== undefined ? content : note.content;
    note.category = category !== undefined ? category : note.category;
    note.tags = tags !== undefined ? tags : note.tags;
    note.status = status !== undefined ? status : note.status;
    note.isPinned = isPinned !== undefined ? isPinned : note.isPinned;

    const updatedNote = await note.save();

    res.status(200).json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await note.deleteOne();

    res.status(200).json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
};
