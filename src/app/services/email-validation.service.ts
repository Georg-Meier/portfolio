import { Injectable} from '@angular/core';

/**
 * Email Validation Service
 * 
 * Handles detailed email validation with specific error messages
 * Supports multilingual error messages (German/English)
 * 
 * @author Eugen Birich
 * @version 1.0.0
 */
@Injectable({
    providedIn: 'root'
})
export class EmailValidationService {
    private emailValidationError: boolean = false;
    private emailValidationMessage: string = '';

    /**
     * Validates email address with detailed error checking
     * @param email - Email address to validate
     * 
     * @returns Object containing validation result and error details
     */
    validateEmailDetailed(email: string): { isValid: boolean; hasError: boolean; errorMessage: string; } {
        const trimmedEmail = email?.trim() || '';

        this.emailValidationError = false;
        this.emailValidationMessage = '';

        const isValid = this.checkEmailExists(trimmedEmail) &&
            this.checkAtSymbol(trimmedEmail) &&
            this.checkEmailParts(trimmedEmail) &&
            this.checkEmailFormat(trimmedEmail) &&
            this.checkEmailPattern(trimmedEmail);

        return { isValid, hasError: this.emailValidationError, errorMessage: this.emailValidationMessage };
    }


     private setEmailValidationError(message: string): void {
        this.emailValidationError = true;
        this.emailValidationMessage = message;
    }
    /**
     * Checks if email exists and is not empty
     */
    private checkEmailExists(email: string): boolean {
        if (!email) {
            this.setEmailValidationError('Bitte geben Sie Ihre E-Mail ein.');
            return false;
        }
        return true;
    }

    /**
     * Validates @ symbol presence and count
     */
    private checkAtSymbol(email: string): boolean {
        if (!email.includes('@')) {
            this.setEmailValidationError('Die E-Mail-Adresse muss @ Symbol enthalten.');
            return false;
        }

        if ((email.match(/@/g) || []).length > 1) {
            this.setEmailValidationError('Die E-Mail-Adresse enthält zu viele @ Symbole.');
            return false;
        }

        return true;
    }

    /**
     * Validates local and domain parts of email
     */
    private checkEmailParts(email: string): boolean {
        const parts = email.split('@');
        const localPart = parts[0];
        const domainPart = parts[1];

        if (!localPart) {
            this.setEmailValidationError('Vor dem @ Symbol fehlt ein Teil der E-Mail.');
            return false;
        }

        if (!domainPart) {
            this.setEmailValidationError('Nach dem @ Symbol fehlt die Domain der E-Mail.');
            return false;
        }

        return this.checkDomainStructure(domainPart);
    }

    /**
     * Validates domain structure and extension
     */
  private checkDomainStructure(domainPart: string): boolean {
        if (!domainPart.includes('.')) {
            this.setEmailValidationError('Die E-Mail-Domain muss einen Punkt enthalten (z. B. .de oder .com).');
            return false;
        }

        const domainParts = domainPart.split('.');
        const extension = domainParts[domainParts.length - 1];

        if (!extension || extension.length < 2) {
            this.setEmailValidationError('Die Domain-Endung muss mindestens zwei Zeichen enthalten.');
            return false;
        }

        return true;
    }

    /**   
     * Returns specific email validation error based on trigger
     */
    private checkEmailFormat(email: string): boolean {
        if (email.includes(' ')) {
            this.setEmailValidationError('Die E-Mail-Adresse darf keine Leerzeichen enthalten.');
            return false;
        }

        if (email.includes('..')) {
            this.setEmailValidationError('Die E-Mail-Adresse darf keine aufeinanderfolgenden Punkte enthalten.');
            return false;
        }

        return true;
    }

    /**
     * Checks email format for spaces and consecutive dots
     */
      
    
    private checkEmailPattern(email: string): boolean {
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        if (!emailPattern.test(email)) {
            this.setEmailValidationError('Die E-Mail-Adresse hat ein ungültiges Format. Beispiel: name@domain.de');
            return false;
        }

        return true;
    }
}
