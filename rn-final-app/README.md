# אפליקציית React Native – פרויקט גמר (פשוט)

אפליקציה במבנה מינימלי אך מספק לדרישות: 8+ מסכים, ניווט, API, ותוספים: מצלמה, מיקום+מפה, PUSH, התחברות Facebook, ספריית עיצוב (`react-native-paper`). נבנתה עם Expo SDK 51.

## התקנה והרצה
- דרישות: Node 18+, אפליקציית Expo Go במכשיר.
- התקנה:
```bash
npm install
```
- הרצה עם טאנל (למכשיר אמיתי):
```bash
npm start
```
סרקו את ה-QR באפליקציית Expo Go.

## קונפיגורציה מהירה
ערכו את `app.json` בסעיף `expo.extra`:
```json
{
  "expo": {
    "extra": {
      "apiBaseUrl": "https://your-api.example.com",
      "facebookAppId": "YOUR_FB_APP_ID"
    }
  }
}
```
- API: נדרשים מסלולים לדוגמה: `POST /auth/login`, `POST /auth/register`, `GET /me`, `GET /items`, `DELETE /items/:id`.
- Facebook: הגדירו אפליקציה בפייסבוק והכניסו App ID. ודאו שה-redirect URI של Expo מאושר.
- מפות: במידת הצורך הכניסו מפתח Google Maps תחת `plugins.react-native-maps.config.googleMapsApiKey`.

## מסכים עיקריים
- Login, Register
- Home (ניווט מהיר)
- Items (משיכת פריטים מה-API)
- ItemDetail (מחיקה/פרטים)
- Map (מיקום + מפה)
- Camera (צילום)
- Notifications (טוקן + התראה מקומית)
- Profile (פרטי משתמש + התנתקות)

## ספריות/תוספים
- ניווט: `@react-navigation/native`, `@react-navigation/native-stack`
- UI: `react-native-paper`
- מצלמה: `expo-camera`
- מיקום: `expo-location` + `react-native-maps`
- התראות: `expo-notifications`
- הזדהות חברתית: `expo-auth-session/providers/facebook`

## טיפים להגשה
- וודאו שהאפליקציה רצה על מכשיר אמיתי דרך Expo Go.
- חברו ל-API צד שרת (לפי דרישת הקורס) ועדכנו את `apiBaseUrl`.
- הוסיפו סרטון UX (Balsamiq/Figma) וקישורי Git בהתאם למסמך הקורס.