import { useEvent } from 'expo';
import { useEffect } from 'react';

import ExpoAlipay from '../ExpoAlipayModule';
import { Platform } from 'react-native';

/**
 * 支付宝 SDK 日志调试 Hook（iOS Only）。
 * 调用即开启日志监听，组件卸载时自动停止监听，并将日志打印到控制台。
 */
export function useDebugLogger() {
  if (Platform.OS !== 'ios') {
    return;
  }
  const log = useEvent(ExpoAlipay, 'onLog');

  useEffect(() => {
    if (log) {
      const time = new Date(log.timestamp).toLocaleTimeString();
      console.log(`[ExpoAlipay] ${time}: ${log.message}`);
    }
  }, [log]);

  // 挂载时开启日志，卸载时停止日志。
  useEffect(() => {
    ExpoAlipay.startLog();
    return () => {
      ExpoAlipay.stopLog();
    };
  }, []);
}
