const { test, expect } = require('@playwright/test');
const PracticeFormPage = require('../pages/practiceFormPage');
const CSVReader = require('../utils/csvReader');

test.describe('Practice Form Tests - Visual Execution', () => {
    let testData;

    test.beforeAll(async () => {
        testData = await CSVReader.readCSV('test-data/test_data.csv');
        console.log(`📊 Loaded ${testData.length} test data sets`);
    });

    test.beforeEach(async ({ page }, testInfo) => {
        console.log(`\n=== 🚀 Starting test: ${testInfo.title} ===`);
    });

    test.afterEach(async ({ page }, testInfo) => {
        console.log(`=== ✅ Finished test: ${testInfo.title} ===\n`);
    });

    test('Quick form submission flow', async ({ page }) => {
        const formPage = new PracticeFormPage(page);
        const data = testData[0];

        await test.step(`1. Navigate to form`, async () => {
            await formPage.navigate(data.url);
        });

        await test.step('2. Fill form quickly with visual feedback', async () => {
            await formPage.fillForm(data);
            await formPage.takeScreenshot('form-filled');
        });

        await test.step('3. Submit and verify success', async () => {
            await formPage.clickSubmit();
            const isSubmitted = await formPage.isFormSubmitted();
            expect(isSubmitted).toBeTruthy();
            
            const successMessage = await formPage.getSuccessMessage();
            expect(successMessage).toBeTruthy();
            console.log(`✅ Success: ${successMessage}`);
        });

        await test.step('4. Return to form', async () => {
            await formPage.clickGoBackToForm();
            const isFormVisible = await formPage.formContainer.isVisible();
            expect(isFormVisible).toBeTruthy();
        });
    });

    test('Rapid multiple data sets test', async ({ page }) => {
        const formPage = new PracticeFormPage(page);

        for (let i = 0; i < Math.min(2, testData.length); i++) {
            const data = testData[i];
            
            await test.step(`Quick test ${i + 1}: ${data.firstName} ${data.lastName}`, async () => {
                console.log(`⚡ Testing ${i + 1}/${testData.length}`);
                
                await formPage.navigate(data.url);
                await formPage.fillForm(data);
                await formPage.clickSubmit();
                
                const isSubmitted = await formPage.isFormSubmitted();
                expect(isSubmitted).toBeTruthy();
                
                await formPage.clickGoBackToForm();
                console.log(`✅ Quick test ${i + 1} completed`);
            });
        }
    });

    test('Fast clear functionality test', async ({ page }) => {
        const formPage = new PracticeFormPage(page);
        const data = testData[0];

        await test.step('1. Quick form fill', async () => {
            await formPage.navigate(data.url);
            await formPage.fillForm(data);
        });

        await test.step('2. Clear and verify', async () => {
            await formPage.clickClear();
            
            const isFirstNameEmpty = await formPage.verifyFieldIsEmpty(formPage.firstNameInput);
            const isLastNameEmpty = await formPage.verifyFieldIsEmpty(formPage.lastNameInput);
            
            expect(isFirstNameEmpty).toBeTruthy();
            expect(isLastNameEmpty).toBeTruthy();
        });
    });

    test('Quick dropdown verification', async ({ page }) => {
        const formPage = new PracticeFormPage(page);
        const data = testData[0];

        await test.step('1. Navigate quickly', async () => {
            await formPage.navigate(data.url);
        });

        await test.step('2. Test dropdowns rapidly', async () => {
            await formPage.selectCountry(data.country);
            await formPage.selectTitle(data.title);
            await formPage.selectPhoneCode(data.phoneCode);
            
            const selectedPhoneCode = await formPage.phoneCodeDropdown.inputValue();
            expect(selectedPhoneCode).toBe(data.phoneCode);
        });
    });
});