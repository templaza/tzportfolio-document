---
sidebar_position: 3.5
description: Copy your license key from the License Manager on tzportfolio.com, paste it into Token Key and activate TZ Portfolio Pro.
---

# Activate Your Pro License

The free version of TZ Portfolio is limited to **50 articles**. A Pro license removes the limit. To activate it, copy the license key from your tzportfolio.com account, paste it into the **Token Key** option of TZ Portfolio and click **Active Now**.

## Before you start

- Update to **TZ Portfolio 5.1.3** or newer. Earlier versions cannot activate a license, because they contact an address that no longer exists.
- Sign in to Joomla as a **Super User**, or as a user who may configure TZ Portfolio (see [ACL](../administration/acl.md)).
- Your server must be able to connect to `tzportfolio.com`.

If you do not have a license yet, see the [pricing page](https://tzportfolio.com/pricing.html).

## Step 1: Copy your license key

1. [Log in to tzportfolio.com](https://tzportfolio.com/login.html) with the account you used to buy the license and open the **License Manager**.
2. Under **Active licenses**, find your license. The license key is the line below its name.
3. Click **Copy** next to the key.
4. Look at **Domains** in the same card. If the domain of your site is not in the list, enter it (for example `example.com`, without `https://`) and click **Add domain**.

![License Manager on tzportfolio.com with the license key, the Copy button and the list of domains](/img/getting-started/license-manager.png)

A subdomain counts as a domain of its own: for a site at `demo.example.com`, add `demo.example.com`.

:::warning
Keep your license key private. Hide it before you share a screenshot or ask for help in a public forum.
:::

## Step 2: Paste the key into Token Key

1. In the Joomla administrator, open **Components → TZ Portfolio → Dashboard**.
2. Click **Options** in the toolbar.
3. On the **General** tab, paste the license key into **Token Key**. The *token key* and the license key are the same thing.
4. Click **Save & Close**.

![Token Key on the General tab of the TZ Portfolio options](/img/getting-started/license-token-key.png)

Saving the key does not activate the license yet. Continue with step 3.

## Step 3: Click Active Now

1. Go back to the TZ Portfolio **Dashboard**. The *TZ Portfolio is Free version* notice is at the top.
2. Click **Active Now** and wait a moment while TZ Portfolio checks the key and the domain.

![The Free version notice with the Active Now button](/img/getting-started/license-active-now.png)

When the license is accepted, the message *Actived Pro version successfully.* appears, the notice is gone and the Dashboard sidebar shows the **License Info** card with a **Pro** badge.

![License Info card with the Pro badge on the TZ Portfolio Dashboard](/img/getting-started/license-info.png)

The card shows:

| Field | What it means |
| --- | --- |
| **License** | Your license key. Hide it before you share a screenshot of the Dashboard. |
| **Date Expiry** | The date until which you get downloads and updates. *Never* means that the license has no end date. |
| **Support Valid** | The date until which you get support. |

A date that has passed is marked **Expired**.

## If the activation fails

| Message | What to do |
| --- | --- |
| *Invalid token key. Please check your token key in global config again.* | **Token Key** is empty. Paste the key in **Options → General** and save before you click **Active Now**. |
| *This token key is not valid for TZ Portfolio, or its license has ended.* | Copy the key again with the **Copy** button, and check in the License Manager that the license is **Active**. |
| *The domain … is not registered for this license.* | Add the domain in the License Manager exactly as the message shows it, then click **Active Now** again. |
| *The license is valid, but it could not be saved.* | Make the folder `administrator/components/com_tz_portfolio/includes` writable and try again. |
| *Unable to verify your license or your hosting provider has blocked outgoing connections.* | Update to TZ Portfolio 5.1.3 or newer. If you already have it, ask your host to allow outgoing HTTPS connections to `tzportfolio.com`. |

If it still does not work, [contact support](../miscellaneous/support.md).

## Move the license to another domain

1. On the old site, click **Delete** in the **License Info** card of the Dashboard and confirm. This removes the license from that site only.
2. In the License Manager, remove the old domain with the **×** next to it and add the new one.
3. On the new site, follow steps 2 and 3 above.

## Updates keep your license

The setup wizard does not ask for a license. When you install a newer version of TZ Portfolio 5 over the current one, the license stays active and you do not have to enter the key again.
