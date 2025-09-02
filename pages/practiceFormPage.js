const BrowserManager = require('../utils/browserManager');

class PracticeFormPage {
    constructor(page) {
        this.page = page;
        
        // Exact XPath locators
        this.countryDropdown = page.locator('//*[@id="root"]/div[2]/div/div/form/div[1]/select');
        this.titleDropdown = page.locator('//*[@id="root"]/div[2]/div/div/form/div[2]/select');
        this.firstNameInput = page.locator('//*[@id="root"]/div[2]/div/div/form/div[3]/div[1]/input');
        this.lastNameInput = page.locator('//*[@id="root"]/div[2]/div/div/form/div[3]/div[2]/input');
        this.dobInput = page.locator('//*[@id="root"]/div[2]/div/div/form/div[4]/div[1]/div/input');
        this.dojInput = page.locator('//*[@id="root"]/div[2]/div/div/form/div[5]/input');
        this.emailInput = page.locator('//*[@id="root"]/div[2]/div/div/form/div[6]/input');
        this.phoneCodeDropdown = page.locator('//*[@id="root"]/div[2]/div/div/form/div[7]/div/div[1]/select');
        this.phoneNumberInput = page.locator('//*[@id="root"]/div[2]/div/div/form/div[7]/div/div[2]/input');
        this.emailRadio = page.locator('//*[@id="root"]/div[2]/div/div/form/div[8]/div/div[1]/input');
        this.phoneRadio = page.locator('//*[@id="root"]/div[2]/div/div/form/div[8]/div/div[2]/input');
        this.clearButton = page.locator('//*[@id="root"]/div[2]/div/div/form/div[9]/button[1]');
        this.submitButton = page.locator('//*[@id="root"]/div[2]/div/div/form/div[9]/button[2]');
        
        // Success page elements
        this.successMessage = page.locator('//*[@id="root"]/div[2]/div/div/div/div[2]/div');
        this.goBackToFormButton = page.locator('//*[@id="root"]/div[2]/div/div/div/div[2]/button');
        
        // Form container
        this.formContainer = page.locator('//*[@id="root"]/div[2]/div/div/form');
    }

    async navigate(url) {
        console.log(`🌐 Navigating to: ${url}`);
        await this.page.goto(url, { 
            waitUntil: 'domcontentloaded', // Faster than networkidle
            timeout: 15000 
        });
        
        await this.waitForFormToLoad();
        await BrowserManager.maximizeWindow(this.page);
        console.log('✅ Page loaded successfully');
    }

    async waitForFormToLoad() {
        await this.formContainer.waitFor({ state: 'visible', timeout: 8000 });
        await this.countryDropdown.waitFor({ state: 'visible', timeout: 5000 });
    }

    async waitForSuccessPage() {
        await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
        await this.goBackToFormButton.waitFor({ state: 'visible', timeout: 5000 });
        console.log('✅ Success page loaded');
    }

    async selectCountry(country) {
        console.log(`🌍 Selecting country: ${country}`);
        await this.countryDropdown.waitFor({ state: 'visible', timeout: 5000 });
        await this.countryDropdown.selectOption({ label: country });
        await this.page.waitForTimeout(300); // Visual delay
        console.log(`✅ Country selected: ${country}`);
    }

    async selectTitle(title) {
        console.log(`👤 Selecting title: ${title}`);
        await this.titleDropdown.waitFor({ state: 'visible', timeout: 5000 });
        await this.titleDropdown.selectOption({ label: title });
        await this.page.waitForTimeout(300); // Visual delay
        console.log(`✅ Title selected: ${title}`);
    }

    async enterFirstName(firstName) {
        console.log(`📝 Entering first name: ${firstName}`);
        await this.firstNameInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.firstNameInput.fill(firstName);
        await this.page.waitForTimeout(200); // Visual delay
        console.log(`✅ First name entered: ${firstName}`);
    }

    async enterLastName(lastName) {
        console.log(`📝 Entering last name: ${lastName}`);
        await this.lastNameInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.lastNameInput.fill(lastName);
        await this.page.waitForTimeout(200); // Visual delay
        console.log(`✅ Last name entered: ${lastName}`);
    }

    async enterDateOfBirth(dob) {
        console.log(`📅 Entering date of birth: ${dob}`);
        await this.dobInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.dobInput.fill(dob);
        await this.page.waitForTimeout(200); // Visual delay
        console.log(`✅ Date of birth entered: ${dob}`);
    }

    async enterDateOfJoining(doj) {
        console.log(`📅 Entering date of joining: ${doj}`);
        await this.dojInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.dojInput.fill(doj);
        await this.page.waitForTimeout(200); // Visual delay
        console.log(`✅ Date of joining entered: ${doj}`);
    }

    async enterEmail(email) {
        console.log(`📧 Entering email: ${email}`);
        await this.emailInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.emailInput.fill(email);
        await this.page.waitForTimeout(200); // Visual delay
        console.log(`✅ Email entered: ${email}`);
    }

    async selectPhoneCode(phoneCode) {
        console.log(`📞 Selecting phone code: ${phoneCode}`);
        await this.phoneCodeDropdown.waitFor({ state: 'visible', timeout: 5000 });
        await this.phoneCodeDropdown.selectOption({ value: phoneCode });
        await this.page.waitForTimeout(300); // Visual delay
        console.log(`✅ Phone code selected: ${phoneCode}`);
    }

    async enterPhoneNumber(phoneNumber) {
        console.log(`📞 Entering phone number: ${phoneNumber}`);
        await this.phoneNumberInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.phoneNumberInput.fill(phoneNumber);
        await this.page.waitForTimeout(200); // Visual delay
        console.log(`✅ Phone number entered: ${phoneNumber}`);
    }

    async selectPreferredContact(contactType) {
        console.log(`📱 Selecting preferred contact: ${contactType}`);
        
        if (contactType.toLowerCase() === 'email') {
            await this.emailRadio.waitFor({ state: 'visible', timeout: 5000 });
            await this.emailRadio.check();
            await this.page.waitForTimeout(300); // Visual delay
            console.log('✅ Email selected as preferred contact');
        } else if (contactType.toLowerCase() === 'phone') {
            await this.phoneRadio.waitFor({ state: 'visible', timeout: 5000 });
            await this.phoneRadio.check();
            await this.page.waitForTimeout(300); // Visual delay
            console.log('✅ Phone selected as preferred contact');
        }
    }

    async clickClear() {
        console.log('🧹 Clicking Clear button');
        await this.clearButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.clearButton.click();
        await this.page.waitForTimeout(500); // Visual delay
        console.log('✅ Form cleared');
    }

    async clickSubmit() {
        console.log('🚀 Clicking Submit button');
        await this.submitButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.submitButton.click();
        await this.page.waitForTimeout(500); // Visual delay
        console.log('✅ Form submitted');
    }

    async clickGoBackToForm() {
        console.log('↩️ Clicking Go Back to Form button');
        await this.goBackToFormButton.waitFor({ state: 'visible', timeout: 5000 });
        await this.goBackToFormButton.click();
        await this.page.waitForTimeout(500); // Visual delay
        console.log('✅ Navigated back to form');
        
        // Wait for form to load again
        await this.waitForFormToLoad();
    }

    async fillForm(formData) {
        console.log('📋 Filling form with data:', formData);
        
        try {
            await this.selectCountry(formData.country);
            await this.selectTitle(formData.title);
            await this.enterFirstName(formData.firstName);
            await this.enterLastName(formData.lastName);
            await this.enterDateOfBirth(formData.dateOfBirth);
            await this.enterDateOfJoining(formData.dateOfJoining);
            await this.enterEmail(formData.email);
            await this.selectPhoneCode(formData.phoneCode);
            await this.enterPhoneNumber(formData.phoneNumber);
            await this.selectPreferredContact(formData.preferredContact);
            
            console.log('✅ Form filled successfully');
        } catch (error) {
            console.error('❌ Error filling form:', error.message);
            throw error;
        }
    }

    async isFormSubmitted() {
        try {
            // Wait for success page to load
            await this.waitForSuccessPage();
            
            // Check if success message is visible
            const isSuccessVisible = await this.successMessage.isVisible();
            const isGoBackButtonVisible = await this.goBackToFormButton.isVisible();
            
            if (isSuccessVisible && isGoBackButtonVisible) {
                console.log('✅ Form submitted successfully - success page loaded');
                return true;
            }
            
            console.log('❌ Form submission may have failed');
            return false;
            
        } catch (error) {
            console.log('Error checking form submission:', error.message);
            return false;
        }
    }

    async getSuccessMessage() {
        try {
            await this.successMessage.waitFor({ state: 'visible', timeout: 3000 });
            return await this.successMessage.textContent();
        } catch (error) {
            console.log('Error getting success message:', error.message);
            return null;
        }
    }

    async verifyWindowMaximized() {
        return await BrowserManager.verifyWindowMaximized(this.page);
    }

    async takeScreenshot(name) {
        await this.page.screenshot({ 
            path: `screenshots/${name}-${new Date().getTime()}.png`,
            fullPage: true 
        });
    }

    // Verification methods
    async verifyFirstNameValue(expectedValue) {
        const actualValue = await this.firstNameInput.inputValue();
        return actualValue === expectedValue;
    }

    async verifyLastNameValue(expectedValue) {
        const actualValue = await this.lastNameInput.inputValue();
        return actualValue === expectedValue;
    }

    async verifyEmailValue(expectedValue) {
        const actualValue = await this.emailInput.inputValue();
        return actualValue === expectedValue;
    }

    async verifyFieldIsEmpty(fieldLocator) {
        const value = await fieldLocator.inputValue();
        return value === '';
    }
}

module.exports = PracticeFormPage;