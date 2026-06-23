let _recoveryUrl: string | null = null
let _isRecovery: boolean = false

export const recoveryStore = {
  set:         (url: string) => { _recoveryUrl = url; _isRecovery = true },
  get:         () => _recoveryUrl,
  isRecovery:  () => _isRecovery,
  clear:       () => { _recoveryUrl = null; _isRecovery = false }
}