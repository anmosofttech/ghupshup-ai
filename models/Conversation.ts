import mongoose, { Schema, Model } from 'mongoose';

export interface IMessage {
  senderType: 'user' | 'avatar';
  content: string;
  timestamp: Date;
}

export interface IConversation {
  userId: string;
  avatarId: string;
  messages: IMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>({
  senderType: {
    type: String,
    enum: ['user', 'avatar'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const ConversationSchema = new Schema<IConversation>({
  userId: {
    type: String,
    required: true,
    index: true,
  },
  avatarId: {
    type: String,
    required: true,
    index: true,
  },
  messages: [MessageSchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt timestamp on save
ConversationSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

const Conversation: Model<IConversation> = 
  mongoose.models.Conversation || mongoose.model<IConversation>('Conversation', ConversationSchema);

export default Conversation;

