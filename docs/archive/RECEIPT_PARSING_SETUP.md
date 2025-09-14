# Receipt Parsing Setup Guide

This guide explains how to set up and use the receipt parsing feature in Voispend.

## Overview

The receipt parsing feature allows users to:
- Take photos of receipts using their device camera
- Choose existing photos from their photo library
- Automatically extract expense data using OpenAI Vision API
- Get structured JSON responses with vendor, amount, date, currency, and confidence
- Fallback to manual entry if parsing fails

## Architecture

```
Mobile App → Backend API → OpenAI Vision API → Structured JSON Response
```

### Security Features
- OpenAI API key is never exposed to the client
- All API calls go through your secure backend
- Images are processed and deleted after parsing
- No PII is logged on the server

## Setup Instructions

### 1. Environment Variables

Set the following environment variables in your Netlify dashboard:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

**Important**: Never commit your OpenAI API key to version control.

### 2. Backend API

The receipt parsing API is implemented as a Netlify function at `/api/receipt-parse`.

#### API Endpoint
- **URL**: `POST /api/receipt-parse`
- **Content-Type**: `application/json`

#### Request Format
```json
{
  "image_b64": "data:image/jpeg;base64,...",
  "locale_hint": "en-US",
  "currency_hint": "USD"
}
```

#### Response Format (Success)
```json
{
  "vendor": "Starbucks",
  "date_iso": "2025-01-15",
  "currency": "USD",
  "amount": 4.95,
  "confidence": 0.92,
  "model": "gpt-4o-mini"
}
```

#### Response Format (Error)
```json
{
  "error": "Could not extract required fields"
}
```

### 3. Mobile App Integration

The receipt scanner is integrated into the main record screen with a mode toggle:

- **Voice Mode**: Traditional voice recording for expenses
- **Receipt Mode**: Camera/photo library access for receipt scanning

#### Components
- `ReceiptScanner.tsx`: Main receipt scanning component
- `openai.ts`: Utility functions for API communication
- `record.tsx`: Updated record screen with mode toggle

## Features

### Smart Model Selection
- **Primary**: `gpt-4o-mini` for cost efficiency
- **Fallback**: `gpt-4o` for low confidence or failed extractions
- Automatic retry logic with confidence thresholds

### Image Processing
- Supports JPEG, PNG, and other common formats
- Automatic image compression (quality: 0.8)
- Aspect ratio optimization (4:3)
- Base64 encoding for API transmission

### Confidence Scoring
- **High (≥0.7)**: Green indicator, proceed with confidence
- **Medium (0.5-0.7)**: Yellow indicator, review recommended
- **Low (<0.5)**: Red indicator, manual review required

### Error Handling
- Network failures with retry options
- Invalid image format detection
- OpenAI API error handling
- User-friendly error messages

## Usage

### For Users
1. Navigate to the Record screen
2. Toggle to "Receipt" mode
3. Choose "Take Photo" or "Choose Photo"
4. Grant camera/photo library permissions
5. Review parsed data and confidence score
6. Confirm or retry if needed

### For Developers
1. Import `ReceiptScanner` component
2. Implement `onReceiptParsed` callback
3. Handle parsed data in your expense form
4. Implement error handling for failed parsing

## Cost Optimization

### OpenAI API Costs
- **gpt-4o-mini**: ~$0.0025 per 1K input tokens
- **gpt-4o**: ~$0.01 per 1K input tokens
- Images are tokenized based on resolution

### Optimization Strategies
- Use `gpt-4o-mini` as primary model
- Implement image resizing (max 1280px width)
- Cache successful parses
- Batch processing for multiple receipts

## Troubleshooting

### Common Issues

#### Permission Denied
- Ensure camera and photo library permissions are granted
- Check device settings for app permissions

#### API Key Errors
- Verify `OPENAI_API_KEY` is set in environment variables
- Check API key has sufficient credits
- Ensure API key has vision model access

#### Image Processing Failures
- Check image format (JPEG/PNG recommended)
- Verify image size (max 20MB for OpenAI)
- Ensure clear, well-lit receipt images

#### Low Confidence Scores
- Improve image quality and lighting
- Ensure receipt text is clearly visible
- Try different angles or distances

### Debug Mode
Enable console logging to debug issues:
```typescript
console.log('Receipt parsing request:', request);
console.log('API response:', response);
```

## Future Enhancements

### Planned Features
- Batch receipt processing
- Receipt image storage (optional)
- OCR fallback for failed AI parsing
- Multi-language receipt support
- Receipt categorization suggestions

### Performance Improvements
- Image preprocessing on device
- Progressive image loading
- Offline receipt queue
- Background processing

## Support

For technical support or feature requests:
1. Check the troubleshooting section above
2. Review OpenAI API documentation
3. Check Netlify function logs
4. Open an issue in the project repository

## Security Notes

- All images are processed in memory and not stored
- API keys are server-side only
- CORS is configured for web access
- Input validation prevents injection attacks
- Rate limiting should be implemented for production use
