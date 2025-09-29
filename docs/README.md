# SchoolSync Documentation

This directory contains comprehensive documentation for the SchoolSync school management platform.

## 📋 Documentation Index

### **Architecture & Design**
- **[UX-UI-ARCHITECTURE.md](./UX-UI-ARCHITECTURE.md)** - Complete UX/UI architecture decisions and design system
- **[firebase-collections.md](./firebase-collections.md)** - Database schema and Firebase collection structure

### **Development Guides**
- **[PROJECT_STYLE_GUIDE.md](../PROJECT_STYLE_GUIDE.md)** - Coding standards and style requirements
- **[CONTRIBUTING.md](../CONTRIBUTING.md)** - Contribution guidelines and development workflow

### **Product Documentation**
- **[README.md](../README.md)** - Project overview and getting started guide

## 🎯 Quick Links for Developers

### **Starting Development**
1. Read [PROJECT_STYLE_GUIDE.md](../PROJECT_STYLE_GUIDE.md) - **MANDATORY**
2. Review [UX-UI-ARCHITECTURE.md](./UX-UI-ARCHITECTURE.md) for design decisions
3. Check [firebase-collections.md](./firebase-collections.md) for data structure

### **Key Architecture Decisions**
- **Layout Pattern**: Layout → View → Components
- **Terminology**: Use "Dashboard" not "Portal"
- **Navigation**: Multi-role user dropdown with context switching
- **Mobile**: Separate mobile layouts with touch optimization
- **Domain Structure**: `/admin/hr/`, `/admin/finance/` organization

### **Design System**
- **Colors**: Green primary theme with dark mode support
- **Typography**: System fonts + Dhivehi font support
- **Responsive**: Mobile-first with 44px touch targets
- **Professional**: No emojis in UI, consistent terminology

---

*For additional help, refer to inline code comments and component documentation.*