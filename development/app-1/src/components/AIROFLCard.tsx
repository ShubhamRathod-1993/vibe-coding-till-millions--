import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/Card'
import { Button } from './ui/Button'
import { cn } from '@/lib/utils'

export interface AIROFLCardProps {
  title: string
  description: string
  children?: React.ReactNode
  className?: string
  footerContent?: React.ReactNode
  actionText?: string
  onAction?: () => void
}

export function AIROFLCard({
  title,
  description,
  children,
  className,
  footerContent,
  actionText,
  onAction,
}: AIROFLCardProps) {
  return (
    <Card className={cn('border-gradient', className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      {children && <CardContent>{children}</CardContent>}
      {(footerContent || actionText) && (
        <CardFooter className="flex justify-between items-center">
          {footerContent}
          {actionText && (
            <Button variant="secondary" onClick={onAction}>
              {actionText}
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  )
}
