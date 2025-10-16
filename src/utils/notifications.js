// 📁 src/utils/notifications.js
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

// Cấu hình Notification hiển thị khi app mở
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function registerForPushNotificationsAsync() {
  let token;
  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      alert("⚠ Quyền thông báo bị từ chối!");
      return;
    }
    const tokenData = await Notifications.getExpoPushTokenAsync({
      projectId: "mmabonus-3d9f9",
    });
    token = tokenData.data;
    console.log("🔥 FCM / Expo Token:", token);
  } else {
    alert("⚠ Chỉ thiết bị thật mới nhận được FCM notification!");
  }
  return token;
}
