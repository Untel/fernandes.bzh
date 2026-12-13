import { OpenPanel } from "@openpanel/web"

const clientId = process.env.NEXT_PUBLIC_OPENPANEL_CLIENT_ID

export const op = new OpenPanel({
  clientId: clientId ?? "",
  trackScreenViews: true,
  // Analytics stay off unless an OpenPanel client ID is configured.
  disabled: process.env.NODE_ENV !== "production" || !clientId,
})
