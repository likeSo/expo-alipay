import { useEvent } from 'expo';
import { useCallback } from 'react';

import { PayOptions } from '../ExpoAlipay.types';
import ExpoAlipay from '../ExpoAlipayModule';

/**
 * 支付宝支付 Hook。
 * 内部使用 useEvent 监听 onPayResult 事件，组件卸载时由 useEvent 自动清理监听。
 * @returns pay 发起支付的方法；result 最新的支付结果事件 payload。
 */
export function usePay() {
  
  const result = useEvent(ExpoAlipay, 'onPayResult');

  const pay = useCallback(async (options: PayOptions) => {
    return ExpoAlipay.pay(options);
  }, []);

  return { pay, result };
}
