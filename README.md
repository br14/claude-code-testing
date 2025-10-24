# Nutrition Tracker

A simple, privacy-focused web application for tracking daily nutrition using USDA FoodData Central API.

## Features

- **Food Search**: Search 300,000+ foods from USDA database
- **Custom Foods**: Add your own foods with nutritional information
- **Daily Tracking**: Log meals and snacks throughout the day
- **Macro Tracking**: Track calories, protein, carbs, and fat
- **Privacy-First**: All data stored locally in your browser (no server, no account needed)
- **Clean UI**: Simple, modern interface optimized for daily use

## Quick Start

### 1. Get a Free USDA API Key

1. Visit [USDA FoodData Central API Key Signup](https://fdc.nal.usda.gov/api-key-signup.html)
2. Fill out the simple form (takes 2 minutes)
3. You'll receive your API key via email instantly

### 2. Open the App

Simply open `nutrition-tracker.html` in your web browser:

```bash
# Option 1: Open directly in browser
open nutrition-tracker.html

# Option 2: Run a simple local server (if you prefer)
python3 -m http.server 8000
# Then visit: http://localhost:8000/nutrition-tracker.html
```

### 3. Enter Your API Key

When you first open the app, you'll be prompted to enter your USDA API key. Paste it in and click "Save API Key" - you only need to do this once.

## How to Use

### Search for Foods
1. Type a food name in the search bar (e.g., "chicken breast", "banana", "oatmeal")
2. Click "Search" or press Enter
3. Browse results and click "Add" to log the food

### Add Custom Foods
1. Click "Add Custom Food" button
2. Enter the food name and nutritional values
3. Click "Add to Log"

### View Your Progress
- See your daily totals at the bottom: Calories, Protein, Carbs, Fat
- Review your food log throughout the day
- Remove items if needed

### Daily Reset
The app automatically tracks food by date. Each day starts fresh, but your previous days' data is saved in your browser's local storage.

## Technical Details

**Built with:**
- Pure HTML, CSS, and JavaScript (no frameworks)
- USDA FoodData Central API for nutrition data
- localStorage for client-side data persistence

**Browser compatibility:**
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript to be enabled
- Responsive design works on mobile and desktop

**Data storage:**
- API key stored in localStorage
- Daily food logs stored in localStorage with date keys
- No server or external database needed
- All data stays on your device

## Privacy & Security

- **100% Local**: All your food logs stay in your browser
- **No Account Required**: No sign-up, no password, no tracking
- **No Cloud Sync**: Data doesn't leave your device
- **USDA API**: Only used for food search, doesn't receive your personal data

## Tips

- Use specific search terms (e.g., "grilled chicken breast" vs just "chicken")
- For packaged foods, include brand names when available
- The USDA database includes both generic foods and branded products
- Nutritional values are per 100g by default - adjust portions as needed
- Clear your browser data will erase your food logs

## Troubleshooting

**"Error searching for food"**
- Check that you entered your API key correctly
- Verify you have an internet connection
- Make sure your API key is valid (check the email from USDA)

**"No results found"**
- Try different search terms
- Use more generic terms (e.g., "apple" instead of "honeycrisp apple")
- Use the "Add Custom Food" option if you can't find what you're looking for

**Data disappeared**
- Check if you're using the same browser
- Don't clear browser data/cache if you want to keep your history
- Data is stored per-device and per-browser

## Future Enhancements

Potential features to add:
- Daily calorie/macro goals
- Weekly/monthly statistics
- Export data to CSV
- Meal templates for quick logging
- Barcode scanning
- Recipe builder with ingredient breakdown

## License

Free to use and modify for personal or educational purposes.

---

**Note**: This app uses the USDA FoodData Central API. Please review their [API usage guidelines](https://fdc.nal.usda.gov/api-guide.html) for rate limits and terms of use.
