import { useEvent } from 'expo';
import { useCallback } from 'react';

import { AuthOptions } from '../ExpoAlipay.types';
import ExpoAlipay from '../ExpoAlipayModule';

/**
 * 支付宝授权登录 Hook。
 * 内部使用 useEvent 监听 onAuthResult 事件，组件卸载时由 useEvent 自动清理监听。
 * @returns auth 发起授权的方法；result 最新的授权结果事件 payload。
 */
export function useAuth() {
  
  const result = useEvent(ExpoAlipay, 'onAuthResult');

  const auth = useCallback(async (options: AuthOptions) => {
    return ExpoAlipay.auth(options);
  }, []);

  return { auth, result };
}
