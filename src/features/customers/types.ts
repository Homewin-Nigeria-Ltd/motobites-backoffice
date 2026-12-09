export type CustomerStatus =
  | "active"
  | "deactivated"
  | "churn"
  | "suspended"
  | "pending"

export type CustomerTab = "all" | "active" | "deactivated" | "churn" | "staff"

export type Customer = {
  id: string
  userId: string
  name: string
  email: string
  initials: string
  avatar: string | null
  status: CustomerStatus
  statusLabel: string
  joinedAt: string
  phone: string
  todayTransaction: number
  todayTransactionFormatted: string
  walletBalance: number
  walletBalanceFormatted: string
  ordersCount: number
  referralCount: number
}

export type CustomerTransaction = {
  id: string
  orderNumber: string
  referenceNumber: string
  mealName: string
  itemImage: string | null
  amountPaid: string
  customerName: string
  deliveryAddress: string
  status: string
  displayStatus: string
  riderName: string
  customerRemark: string
  orderedAt: string
  paymentMethod: string
  deliveryTime: string
  customerReview: string
  riderReview: string
  kitchen: string | null
}

export type CustomerCnplTransaction = {
  id: string
  title: string
  description: string
  amount: string
}

export type CustomerReferral = {
  id: string
  name: string
  email: string
  phone: string
  signedUpAt: string
  hasFunded: boolean
  totalFundedAmount: number
  totalFundedAmountFormatted: string
  referrerEarnings: number
  referrerEarningsFormatted: string
}

export type ReferralSignup = {
  id: string
  referrerId: string | null
  referrerName: string
  referredId: string | null
  referredName: string
  referredEmail: string
  referredPhone: string
  signedUpAt: string
  hasFunded: boolean
  totalFundedAmount: number
  totalFundedAmountFormatted: string
  referrerEarnings: number
  referrerEarningsFormatted: string
}

export type ReferralPeriod = "all" | "24h" | "week" | "month" | "custom"

export type ReferralCategory = "funded" | "unfunded"

export type ReferralListParams = {
  page: number
  per_page?: number
  from?: string
  to?: string
  category?: ReferralCategory
}

export type CustomerReferralStats = {
  totalReferralsCount: number
  fundedReferralsCount: number
  referrerActualEarnings: number
  referrerActualEarningsFormatted: string
  referrerExpectedEarnings: number
  referrerExpectedEarningsFormatted: string
  referrerTotalPotentialEarnings: number
  referrerTotalPotentialEarningsFormatted: string
}

export type CustomerWalletAccount = {
  accountNumber: string
  accountName: string
  bankName: string
  currency: string
  status: string
}

export type ApiWalletAccount = {
  account_number?: string | null
  account_name?: string | null
  bank_name?: string | null
  currency?: string | null
  status?: string | null
}

export type CustomerDetail = Customer & {
  firstName: string
  lastName: string
  homeAddress: string
  deliveryAddress: string
  avatar: string | null
  joinedAtIso: string | null
  acquisitionSource: string | null
  isStaff: boolean
  ordersCount: number
  lifetimeValueKobo: number | null
  lifetimeValueFormatted: string
  lastOrderDate: string | null
  averageOrderValueKobo: number | null
  averageOrderValueFormatted: string
  preferredPaymentMethod: string | null
  walletAccount: CustomerWalletAccount
  overdraftBalance: number
  overdraftBalanceFormatted: string
  overdraftEligibility: number
  cnplEnabled: boolean
  transactions: CustomerTransaction[]
  cnplTransactions: CustomerCnplTransaction[]
  referrals: CustomerReferral[]
  referralStats: CustomerReferralStats
}

export type CustomerTrend = "up" | "down"

export type CustomerSummaryStat = {
  key: CustomerTab
  label: string
  value: number
  changePercent: number
  trend: CustomerTrend
}

export type CustomerFundingCategory = "all" | "funded" | "unfunded"

export type CustomerListParams = {
  page: number
  per_page?: number
  search?: string
  tab?: CustomerTab
  fulfillment_branch_id?: number | null
  category?: CustomerFundingCategory
  amount?: number
  /** Exactly one delivered order. Send as `1` when filtering. */
  successful_orders?: 1
}

export type CustomerListMeta = {
  current_page: number
  last_page: number
  per_page: number
  total: number
}

export type CustomerListResponse = {
  items: Customer[]
  meta: CustomerListMeta
}

export type ReferralPlatformStats = {
  totalReferralsCount: number
  fundedReferralsCount: number
  platformActualPayouts: number
  platformActualPayoutsFormatted: string
  platformExpectedPayouts: number
  platformExpectedPayoutsFormatted: string
  platformTotalPotentialPayouts: number
  platformTotalPotentialPayoutsFormatted: string
}

export type ReferralListMeta = CustomerListMeta & ReferralPlatformStats

export type ReferralListResponse = {
  items: ReferralSignup[]
  meta: ReferralListMeta
}

export type CustomerSummaryResponse = {
  stats: CustomerSummaryStat[]
}

export type ApiCustomer = {
  id: number
  user_code?: string
  user_id?: number | string
  name?: string
  full_name?: string
  first_name?: string
  last_name?: string
  email?: string
  initials?: string
  avatar?: string | null
  status?: string
  status_label?: string
  joined_at?: string
  phone?: string | null
  home_address?: string
  today_transaction?: number
  today_transaction_formatted?: string
  today_transaction_amount?: number
  wallet_balance?: number
  wallet_balance_formatted?: string
  orders_count?: number
  referral_count?: number
  referrals?: ApiReferredCustomer[]
  overdraft_balance?: number
  overdraft_balance_formatted?: string
  overdraft_eligibility?: number
  is_staff?: boolean | null
  transaction_history?: ApiCustomerTransaction[]
  transactions?: ApiCustomerTransaction[]
  cnpl_transactions?: ApiCustomerCnplTransaction[]
  chop_now_pay_later_transactions?: ApiCustomerCnplTransaction[]
}

export type ApiCustomerTransaction = {
  id?: number | string
  order_number?: string
  reference_number?: string
  order_id?: number | string
  meal_name?: string
  item_name?: string
  item_image?: string | null
  amount_paid?: number
  amount_paid_formatted?: string
  customer_name?: string
  delivery_address?: string
  status?: string
  display_status?: string
  rider_name?: string | null
  kitchen?: string | null
  customer_remark?: string
  ordered_at?: string
  created_at?: string
  payment_method?: string
  delivery_time?: string
  customer_review?: string
  rider_review?: string
}

export type ApiCustomerCnplTransaction = {
  id?: number | string
  title?: string
  description?: string
  amount?: number
  amount_formatted?: string
}

export type ApiCustomerListResponse = {
  success?: boolean
  data: ApiCustomer[]
  meta: CustomerListMeta
  message?: string
}

export type ApiCustomerProfile = {
  id: number
  first_name?: string
  last_name?: string
  name?: string
  email?: string
  phone?: string | null
  status?: string
  avatar?: string | null
  joined_at?: string
  joined_at_iso?: string | null
  delivery_address?: string | null
  acquisition_source?: string | null
  is_staff?: boolean | null
  home_addresses?: Array<string | { address?: string }>
  wallet_account?: ApiWalletAccount | null
}

export type ApiCustomerAccount = {
  wallet_balance?: number
  wallet_balance_formatted?: string
  orders_count?: number
  today_transaction?: number
  today_transaction_formatted?: string
  lifetime_value_kobo?: number | null
  lifetime_value_formatted?: string | null
  last_order_date?: string | null
  average_order_value_kobo?: number | null
  average_order_value_formatted?: string | null
  preferred_payment_method?: string | null
  referral_count?: number
  wallet_account?: ApiWalletAccount | null
}

export type ApiCustomerCnpl = {
  overdraft_balance?: number
  overdraft_balance_formatted?: string
  eligibility_limit?: number
  eligibility_limit_formatted?: string
  is_enabled?: boolean
  transactions?: ApiCustomerCnplTransaction[]
}

export type ApiCustomerDetailData = {
  profile: ApiCustomerProfile
  account?: ApiCustomerAccount
  wallet_account?: ApiWalletAccount | null
  cnpl?: ApiCustomerCnpl
  chop_now_pay_later?: ApiCustomerCnpl
  cnpl_transactions?: ApiCustomerCnplTransaction[]
  recent_orders?: ApiCustomerTransaction[]
  referral_count?: number
  referrals?: ApiReferredCustomer[]
  metadata?: ApiCustomerReferralMeta
  is_staff?: boolean | null
}

export type ApiReferralPerson = {
  id?: number | string
  name?: string
  email?: string
  phone?: string | null
  referred_at?: string
}

export type ApiReferredCustomer = ApiReferralPerson & {
  status?: string
  has_funded?: boolean
  total_funded_amount?: number
  referrer_earnings?: number
}

export type ApiReferralSignup = {
  id: number
  name: string
  email?: string
  phone?: string | null
  status?: string
  referred_at?: string
  has_funded?: boolean
  total_funded_amount?: number
  referrer_earnings?: number
  referrer?: {
    id: number
    name?: string
    email?: string
  } | null
}

export type ApiReferralListMeta = CustomerListMeta & {
  total_referrals_count?: number
  funded_referrals_count?: number
  platform_actual_payouts?: number
  platform_expected_payouts?: number
  platform_total_potential_payouts?: number
}

export type ApiReferralListResponse = {
  success?: boolean
  data: ApiReferralSignup[]
  meta: ApiReferralListMeta
  message?: string
}

export type ApiCustomerReferralMeta = {
  total_referrals_count?: number
  funded_referrals_count?: number
  referrer_actual_earnings?: number
  referrer_expected_earnings?: number
  referrer_total_potential_earnings?: number
}

export type ApiCustomerResponse = {
  success?: boolean
  data: ApiCustomerDetailData
  meta?: ApiCustomerReferralMeta
  message?: string
}

export type ApiCustomerOverviewStat = {
  key?: string
  label?: string
  value?: number
  count?: number
  change_percent?: number
  change?: number
  trend?: CustomerTrend | string
}

export type ApiCustomerOverviewResponse = {
  success?: boolean
  data: {
    kpis?: ApiCustomerOverviewStat[]
  }
  message?: string
}

export type IncreaseCnplEligibilityInput = {
  id: string
  amount: number
}

export type UpdateCustomerStaffStatusInput = {
  id: string
  is_staff: boolean
}

export type CustomerActionResult<T = undefined> =
  | { success: true; data?: T; message?: string }
  | { success: false; error: string }
