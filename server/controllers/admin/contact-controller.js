import Contact from '../../models/Contact.js';

const submitContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    const saved = await new Contact({ name, email, message }).save();
    res.status(201).json({ success: true, message: 'Message sent successfully', data: saved });
  } catch (error) {
    console.error('Backend Error:', error.message);
    res.status(500).json({ success: false, message: 'Failed to send message', error: error.message });
  }
};

const getAllContactMessages = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, messages });
  } catch (error) {
    console.error('Fetch Error:', error.message);
    res.status(500).json({ success: false, message: 'Error fetching contact messages', error: error.message });
  }
};

const deleteContactMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const deleted = await Contact.findByIdAndDelete(messageId);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }
    res.status(200).json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Delete Error:', error.message);
    res.status(500).json({ success: false, message: 'Error deleting message', error: error.message });
  }
};

export { submitContactMessage, getAllContactMessages, deleteContactMessage };
