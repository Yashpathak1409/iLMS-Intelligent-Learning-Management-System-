import mongoose from 'mongoose';

const questionSchema = mongoose.Schema(
  {
    field: {
      type: String,
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    keywords: [
      {
        type: String,
        required: true,
      }
    ]
  },
  {
    timestamps: true,
  }
);

const Question = mongoose.model('Question', questionSchema);

export default Question;
