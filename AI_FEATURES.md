# AI-Powered Features in SplitEase

The app now uses OpenAI to provide intelligent expense management features.

## Features

### 1. Auto-Categorization
- Automatically categorizes expenses as you type
- Categories: Food, Travel, Shopping, Entertainment, Bills, Healthcare, Transportation, Other
- Shows category badge in real-time

### 2. Receipt Analysis (Coming Soon)
- Analyze receipt text/images
- Extract expense details automatically
- Fill in description, amount, and category

### 3. Smart Split Suggestions
- Suggests whether to split equally or by exact amounts
- Considers context (meals = equal, different items = exact)

### 4. Description Suggestions
- Auto-complete expense descriptions
- Smart suggestions based on partial text

## Setup

The OpenAI API key is configured. For production:
1. Move API key to environment variables
2. Use secure storage
3. Consider rate limiting

## API Key Security

⚠️ **Important**: The API key is currently in code. For production:
- Move to `.env` file (not committed to git)
- Use environment variables
- Consider backend proxy for API calls

Current setup works for development/testing.
