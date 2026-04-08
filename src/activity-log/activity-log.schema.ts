import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
import { Document } from 'mongoose';

@Schema({timestamps: true})
export class ActivityLog extends Document {

    @Prop({ required : true})
    action:string;

    @Prop({ required : true})
    entityId:string;
    
    @Prop({ type: Object})
    metadata: Record<string, any>;
}

export const ActivityLogSchema = SchemaFactory.createForClass(ActivityLog);