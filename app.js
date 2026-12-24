const mongoose = require('mongoose');

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/college';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  studentId: { type: String, required: true },
  grade: { type: Number, min: 0, max: 100 },
});

const Student = mongoose.model('Student', studentSchema);

async function main() {
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    // Create
    const created = await Student.create({
      name: 'Nada Elsaeed Ali',
      studentId: 'YOUR_STUDENT_ID',
      grade: 85,
    });
    console.log('Created:', created);

    // Read
    const found = await Student.findById(created._id);
    console.log('Read:', found);

    // Update
    const updated = await Student.findByIdAndUpdate(
      created._id,
      { grade: 95 },
      { new: true, runValidators: true }
    );
    console.log('Updated:', updated);

    // Delete
    const deleted = await Student.findByIdAndDelete(created._id);
    console.log('Deleted:', deleted);
  } catch (error) {
    console.error('Error:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected');
  }
}

main();
