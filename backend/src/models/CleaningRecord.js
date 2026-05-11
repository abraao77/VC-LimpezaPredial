const mongoose = require('mongoose');

const cleaningRecordSchema = new mongoose.Schema({
  scale: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scale',
    required: true
  },
  resident: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resident',
    required: true
  },
  week: {
    type: Number,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['pendente', 'em-andamento', 'concluído', 'atrasado', 'rejeitado'],
    default: 'pendente'
  },
  completedAt: {
    type: Date
  },
  completedTime: {
    type: String // Horário no formato HH:MM
  },
  photos: [{
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  observations: {
    type: String,
    trim: true
  },
  confirmation: {
    text: String,
    confirmedAt: Date,
    confirmed: {
      type: Boolean,
      default: false
    }
  },
  approvalStatus: {
    type: String,
    enum: ['pendente', 'aprovado', 'rejeitado'],
    default: 'pendente'
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resident'
  },
  approvalNotes: {
    type: String,
    trim: true
  },
  approvalDate: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Índices para consultas rápidas
cleaningRecordSchema.index({ resident: 1, week: 1, year: 1 });
cleaningRecordSchema.index({ status: 1, week: 1 });
cleaningRecordSchema.index({ createdAt: -1 });

module.exports = mongoose.model('CleaningRecord', cleaningRecordSchema);
