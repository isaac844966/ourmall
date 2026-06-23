import React from 'react';
import { OrderItemStatus, OrderStatus } from '../../types';
import { Badge } from '../common/Badge';

const statusConfig: Record<OrderItemStatus | OrderStatus, { label: string; color: 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'gray' }> = {
  pending: { label: 'Pending', color: 'warning' },
  confirmed: { label: 'Confirmed', color: 'primary' },
  shipped: { label: 'Shipped', color: 'accent' },
  delivered: { label: 'Delivered', color: 'success' },
  cancelled: { label: 'Cancelled', color: 'error' },
  active: { label: 'Active', color: 'success' },
  partially_cancelled: { label: 'Partially Cancelled', color: 'warning' },
  fully_cancelled: { label: 'Cancelled', color: 'error' },
  completed: { label: 'Completed', color: 'success' },
};

interface StatusBadgeProps {
  status: OrderItemStatus | OrderStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const config = statusConfig[status];
  return <Badge label={config.label} color={config.color} size={size} />;
}
