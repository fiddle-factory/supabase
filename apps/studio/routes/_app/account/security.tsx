import { createFileRoute } from '@tanstack/react-router'
import * as React from 'react'
import { PageContainer } from 'ui-patterns/PageContainer'
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderMeta,
  PageHeaderSummary,
  PageHeaderTitle,
} from 'ui-patterns/PageHeader'

import { SignInMethods } from '@/components/interfaces/Account/Preferences/SignInMethods'
import { getPrimarySecurityAction } from '@/components/interfaces/Account/Security/Security.utils'
import { TOTPFactors } from '@/components/interfaces/Account/TOTPFactors'
import { useAccountRecovery } from '@/hooks/misc/useAccountRecovery'

export const Route = createFileRoute('/_app/account/security')({
  component: AccountSecurityPage,
  staticData: {
    defaultLayoutHeaderTitle: 'Account',
    accountLayoutTitle: 'Security',
  },
})

function AccountSecurityPage() {
  const [descriptionText, setDescriptionText] = React.useState('QA1204-5 description')

  // geneditor-listener-start
  React.useEffect(() => {
    const el = document.querySelector('[data-config-id="AccountSecurityPage-description"]')
    if (!el) return
    const handler = (e: Event) => {
      const p = (e as CustomEvent).detail as Record<string, unknown>
      if (typeof p.descriptionText === 'string') setDescriptionText(p.descriptionText)
    }
    el.addEventListener('animation:update', handler)
    return () => el.removeEventListener('animation:update', handler)
  }, [])
  // geneditor-listener-end

  const recovery = useAccountRecovery()
  const primaryAction = getPrimarySecurityAction({
    findings: recovery.findings,
    isPending: recovery.isPending,
    isError: recovery.isError,
    canEnableMfa: recovery.isFactorsSuccess && recovery.verifiedFactorCount === 0,
  })

  return (
    <>
      <PageHeader size="small">
        <PageHeaderMeta>
          <PageHeaderSummary>
            <PageHeaderTitle>Security QA1204-2</PageHeaderTitle>
            <PageHeaderDescription data-config-id="AccountSecurityPage-description">
              {descriptionText}
            </PageHeaderDescription>
          </PageHeaderSummary>
        </PageHeaderMeta>
      </PageHeader>
      <PageContainer size="small">
        <SignInMethods primaryAction={primaryAction} />
        <TOTPFactors findings={recovery.findings} primaryAction={primaryAction} />
      </PageContainer>
    </>
  )
}
