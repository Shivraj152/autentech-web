interface Navigator {
  readonly deviceMemory?: number;
  readonly connection?: {
    readonly effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
    readonly saveData?: boolean;
  };
  readonly standalone?: boolean;
}
