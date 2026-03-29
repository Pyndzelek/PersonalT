import { createMMKV } from "react-native-mmkv";

export const queryCacheStorage = createMMKV({
  id: "react-query-cache",
});
