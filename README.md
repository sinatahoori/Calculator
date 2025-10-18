# Calculator App

A modern calculator application with a NestJS backend and Next.js frontend, featuring a beautiful green theme and real calculator interface.

## ✨ Features

- **Real Calculator Interface**: Full keypad with number buttons, operations, and equals
- **4 Basic Operations**: Addition (+), Subtraction (-), Multiplication (×), Division (÷)
- **Decimal Support**: Floating-point number calculations
- **Multi-step Operations**: Chain calculations and use results in subsequent operations
- **Green Theme**: Eco-friendly color palette with gradient backgrounds
- **Responsive Design**: Works on desktop and mobile devices
- **Loading States**: Visual feedback during calculations

## 🏗️ Project Structure

- `backend/` - NestJS REST API with `/calculate` endpoint
- `frontend/` - Next.js app with calculator UI
- `docker-compose.yml` - Multi-container Docker setup

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Docker Desktop (optional)

### Local Development

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

The backend runs on `http://localhost:3000` and the frontend runs on `http://localhost:3000` (Next.js will use port 3001 if 3000 is occupied).

### Using Docker
```bash
docker-compose up --build
```

## 🧮 Usage

1. Click number buttons to input values
2. Select an operation (+, -, ×, ÷)
3. Enter the second number
4. Press `=` to calculate
5. Use `C` to clear and start over

## 🎨 Theme

The application uses a beautiful green color palette inspired by sustainability themes, with gradient backgrounds and modern UI components.

## 📦 Deployment

1. Push to GitHub
2. Set up CI/CD pipeline
3. Deploy containers to your preferred hosting platform

## 🤝 Contributing

Feel free to submit issues and enhancement requests!
