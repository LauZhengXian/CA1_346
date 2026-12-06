# Spending Tracker

Spending Tracker is a React Native app built with Expo for C346 CA1. It helps users record everyday purchases and see how much they have spent.

## Feature highlights

- **Add a purchase.** Enter an item name and price. The form checks both fields before saving the purchase.
- **Edit or delete a purchase.** Correct a name or price from the Edit screen, or remove a purchase after confirming the deletion.
- **Track spending.** The Home screen lists each purchase and shows the total. Tap **Show Summary** to see the number of purchases and their combined cost.
- **Keep purchases between sessions.** AsyncStorage saves the list on the device. When the app opens again, it loads the saved purchases.

## Screenshots

### Home
![Home screen showing recorded purchases and the total spent](screenshots/home.png)

### Add a purchase
![Add Item screen with an item name and price entered](screenshots/add-item.png)

### Spending summary
![Summary showing the number of purchases and the total spent](screenshots/summary.png)

## Run the app

1. Clone the repository and open the folder containing `package.json` in WebStorm.
2. In the terminal, run `npm install` to install the dependencies.
3. Run `npx expo start` to start the development server.
4. With an Android emulator running, press `a` in the terminal to open the app.
