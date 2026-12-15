#!/bin/bash
sed -i "s/your bank&apos;s/your bank\&apos;s/g" src/app/deposit/review/page.tsx
sed -i "s/Driver&apos;s/Driver\&apos;s/g" src/app/kyc/page.tsx
sed -i "s/Don&apos;t/Don\&apos;t/g" src/app/page.tsx
sed -i "s/PayFlex&apos;s/PayFlex\&apos;s/g" src/app/send/review/page.tsx
sed -i "s/We&apos;ve/We\&apos;ve/g" src/app/verify/page.tsx
sed -i "s/Didn&apos;t/Didn\&apos;t/g" src/app/verify/page.tsx
sed -i "s/you&apos;d/you\&apos;d/g" src/app/withdraw/page.tsx
