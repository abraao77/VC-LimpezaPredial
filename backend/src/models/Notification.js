const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
  resident: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resident',
    required: true
  },
  type: {
    type: String,
    enum: ['inicio-semana', 'lembrete', 'atraso', 'aprovacao', 'rejeicao', 'alteracao'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  relatedScale: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Scale'
  },
  relatedCleaningRecord: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CleaningRecord'
  },
  channels: {
    system: {
      type: Boolean,
      default: true
    },
    email: {
      type: Boolean,
      default: false
    },
    push: {
      type: Boolean,
      default: false
    }
  },
  read: {
    type: Boolean,
    default: false
  },
  readAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Índices
notificationSchema.index({ resident: 1, createdAt: -1 });
notificationSchema.index({ read: 1, resident: 1 });

module.exports = mongoose.model('Notification', notificationSchema);
