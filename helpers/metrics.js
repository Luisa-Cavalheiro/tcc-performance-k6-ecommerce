import { Trend, Rate, Counter } from 'k6/metrics';
export const loginDuration = new Trend(
    'login_duration',
    true
);
export const orderDuration = new Trend(
    'order_duration',
    true
);
export const orderSuccessRate = new Rate(
    'order_success_rate'
);
export const totalOrders = new Counter(
    'total_orders'
);
export const checkoutDuration = new Trend(
    'checkout_duration', true
);
export const checkoutSuccessRate = new Rate(
    'checkout_success_rate'
);
export const ordersCreatedCounter = new Counter(
    'orders_created_total'
);