export const getNotes = (req, res) => {
  res.status(200).send("Ladle Meow Backend Server is running!");
};

export const createNote = (req, res) => {
  res.status(200).send("Note created successfully!");
}; 

export const updateNote = (req, res) => {
  res.status(200).send("Note updated successfully!");
}; 

export const deleteNote = (req, res) => {
  res.status(200).send("Note deleted successfully!");
}; 


