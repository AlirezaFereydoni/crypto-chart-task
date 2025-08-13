# Cryptocurrency Performance Dashboard

A full-featured cryptocurrency performance analysis dashboard built with Next.js, TypeScript, ECharts, and Tailwind CSS. This project demonstrates efficient data fetching, smart data aggregation, and responsive data visualization for large datasets.

## 🚀 Project Overview

This project fetches 5000 cryptocurrencies' performance data via a simulated paginated API, aggregates the top performers, and visualizes them using ECharts in a responsive bar chart. Users can dynamically switch between different timeframes (24h, 7d, 30d, 90d) and adjust the number of cryptocurrencies displayed.

## ✨ Features

- **Efficient Data Fetching**: Simulates a paginated API with 5000 cryptocurrency records
- **Smart Data Aggregation**: Groups smaller cryptocurrencies into "Others" category for optimal visualization
- **Interactive Charts**: Dynamic ECharts bar charts with zoom, pan, and responsive design
- **Performance Metrics**: Support for 24h, 7d, 30d, and 90d performance data
- **Mobile Responsive**: Optimized for all screen sizes with Tailwind CSS
- **Real-time Updates**: Smooth transitions when switching between metrics
- **Error Handling**: Comprehensive error boundaries and user-friendly error messages
- **Loading States**: Beautiful loading indicators and progress feedback

## 🛠️ Tech Stack

- **Next.js 15** (App Router, latest version)
- **TypeScript** - Full type safety
- **ECharts.js** - Professional charting library
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **React Hooks** - Custom hooks for data fetching and state management

## 🏗️ Technical Approach

### Data Fetching Strategy

- **Controlled Concurrency**: Processes 5 API requests simultaneously to balance speed and server load
- **Batch Processing**: Fetches data in batches with configurable delays between batches
- **Efficient Pagination**: Handles 50 pages of 100 records each (5000 total)
- **Memory Management**: Generates realistic data upfront and stores in memory for simulation

### Data Aggregation & Visualization

- **Smart Downsampling**: Shows top N cryptocurrencies by performance metric
- **Dynamic Grouping**: Automatically groups remaining data into "Others" category
- **Performance Optimization**: Uses React.memo and useMemo for chart re-renders
- **Responsive Design**: Chart adapts to different screen sizes with proper scaling

### State Management

- **Zustand Store**: Centralized state for data, UI state, and computed values
- **Optimistic Updates**: Immediate UI feedback with background data processing
- **Error Boundaries**: Graceful error handling at component boundaries
- **Loading States**: Comprehensive loading indicators throughout the application

## 🚀 How to Run the Project Locally

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd crypto-chart
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 📊 Data Structure

The simulated API returns cryptocurrency data with the following structure:

```typescript
interface IDataDTO {
  perf_24h: number; // 24-hour performance percentage
  perf_7d: number; // 7-day performance percentage
  perf_30d: number; // 30-day performance percentage
  perf_90d: number; // 90-day performance percentage
  cryptocurrency: string; // Cryptocurrency name
}
```

## 🎯 Key Components

- **`CryptoChart`**: Main ECharts visualization component
- **`ChartControls`**: Metric selection and display options
- **`StatsSummary`**: Key performance statistics dashboard
- **`ErrorBoundary`**: Error handling and recovery
- **`useCryptoData`**: Custom hook for data fetching
- **`cryptoStore`**: Zustand store for state management

## 🔧 Configuration

### Performance Tuning

- **Concurrency**: Adjust `concurrency` parameter in `fetchAllData()` for different server capabilities
- **Batch Delays**: Modify `delayBetweenBatches` for optimal API rate limiting
- **Chart Data Points**: Change `topN` options (25, 50, 75, 100) for different visualization densities

### Chart Customization

- **Colors**: Modify chart colors in `CryptoChart.tsx`
- **Animations**: Adjust ECharts animation settings
- **Responsiveness**: Customize breakpoints in Tailwind config

## 🚧 Challenges and Trade-offs

### Performance vs. Complexity

- **Server-side Processing**: Pre-processes data to avoid massive client-side loads
- **Trade-off**: Less flexibility for real-time data updates, but significantly improved first paint time
- **Solution**: Implemented efficient data fetching with controlled concurrency

### Data Visualization

- **Large Dataset Challenge**: 5000 cryptocurrencies can't all be displayed simultaneously
- **Trade-off**: Loss of individual data point visibility for better overall chart readability
- **Solution**: Smart aggregation with "Others" category and configurable top N display

### Mobile Responsiveness

- **Chart Complexity**: ECharts can be complex on small screens
- **Trade-off**: Simplified interactions on mobile vs. full desktop functionality
- **Solution**: Responsive design with touch-friendly controls and adaptive chart sizing

## 🎨 Bonus Implementations

- ✅ **Loading Indicators**: Beautiful spinners and progress feedback
- ✅ **Error Handling**: Comprehensive error boundaries and user notifications
- ✅ **Data Caching**: Efficient state management to avoid unnecessary re-fetching
- ✅ **Responsive Design**: Mobile-first approach with Tailwind CSS
- ✅ **Performance Optimization**: Debounced updates and memoized chart options
- ✅ **Accessibility**: Proper ARIA labels and keyboard navigation support

## 🔮 Future Enhancements

- **Real-time Updates**: WebSocket integration for live data
- **Advanced Filtering**: Search and filter capabilities
- **Export Functionality**: PDF/CSV export of chart data
- **Dark Mode**: Theme switching support
- **More Chart Types**: Line charts, candlestick charts for time series data
- **Data Persistence**: Local storage for user preferences

## 📝 Notes

This project demonstrates real-world engineering challenges including:

- Handling large datasets efficiently
- Balancing performance with user experience
- Implementing responsive data visualization
- Managing complex state in React applications
- Building maintainable and scalable code architecture

The simulated API provides realistic cryptocurrency data with varying performance metrics, allowing for comprehensive testing of the visualization and aggregation logic without external dependencies.

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve this project.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
