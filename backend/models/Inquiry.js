import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    brandName: {
      type: String,
      required: [true, 'Brand or Company name is required'],
      trim: true,
      maxlength: [120, 'Brand name cannot exceed 120 characters']
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        'Please provide a valid email address'
      ]
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      minlength: [7, 'Phone number must be at least 7 digits'],
      maxlength: [20, 'Phone number cannot exceed 20 digits']
    },
    package: {
      type: String,
      required: [true, 'Please select a sponsorship package'],
      enum: {
        values: [
          'Single Ad Placement (₹15,000)',
          '5 Ads Package (₹75,000)',
          'Creator Referral Special Offer (₹30,000)',
          'Custom Campaign / Other'
        ],
        message: '{VALUE} is not a valid package option'
      }
    },
    message: {
      type: String,
      required: [true, 'Campaign requirements or message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters long'],
      maxlength: [2000, 'Message cannot exceed 2000 characters']
    },
    status: {
      type: String,
      enum: ['New', 'Reviewed', 'In Discussion', 'Closed'],
      default: 'New'
    },
    source: {
      type: String,
      default: 'Website Sponsorship Form'
    }
  },
  {
    timestamps: true
  }
);

const Inquiry = mongoose.model('Inquiry', inquirySchema);

export default Inquiry;
