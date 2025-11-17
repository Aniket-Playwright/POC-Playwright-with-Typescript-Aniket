import { Page, expect, Locator } from "@playwright/test";
import { getFormattedDate } from "../tests/utils/helper 2";
import { BasePage } from "./basePage";

export class FlightBookingPage extends BasePage {
  readonly page: Page;

  // Modal Locators
  readonly loginModal: Locator;
  readonly mobileInput: Locator;
  readonly continueBtn: Locator;
  readonly accountList: Locator;
  readonly closeBtn: Locator;

  // Flight booking locators
  readonly searchBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;

    // Modal locators
    this.loginModal = page.locator('section[data-cy="CommonModal_2"]');
    this.mobileInput = this.loginModal.locator('input[data-cy="userName"]');
    this.continueBtn = this.loginModal.locator('button[data-cy="continueBtn"]');
    this.accountList = this.loginModal.locator('ul[data-cy="LoginFlowPopup_82"] li');
    this.closeBtn = this.loginModal.locator('span[data-cy="closeModal"]');

    // Flight booking locators
    this.searchBtn = page.getByText("Search");
  }

  /*
   * @tag Login
   * Fill mobile number in the modal and click on continue.
   */
  async enterMobileNumber(mobileNumber: string) {
    console.log(` [Login] Entering mobile number: ${mobileNumber}`);

    const modal = this.page.locator('section[data-cy="CommonModal_2"]');
    await expect(modal).toBeVisible();
    console.log("  Modal is visible.");

    await modal.locator('input[data-cy="userName"]').fill(mobileNumber);
    console.log("  Mobile number entered.");

    await modal.locator('button[data-cy="continueBtn"]').click();
    console.log("  Clicked Continue button.");
  }

  /*
   * @tag AccountSelection
   * Selects the account type (Personal or MyBiz) in the login modal.
   */
  async selectAccount(accountType: string) {
    console.log(` [AccountSelection] Selecting account type: ${accountType}`);

    const modal = this.page.locator('section[data-cy="CommonModal_2"]');
    const normalized = accountType.toLowerCase().includes("personal") ? "personal" : "myBiz";

    console.log(`  Normalized account type: ${normalized}`);

    await modal.locator(`ul[data-cy="LoginFlowPopup_82"] li[data-acctype="${normalized}"]`).click();
    console.log(`  Selected ${normalized} account.`);

    if (normalized === "personal") {
      await modal.locator('span[data-cy="closeModal"]').click();
      console.log("  Closed personal account modal.");
    } else {
      await this.page.mouse.click(0, 0);
      console.log("  Clicked outside to close MyBiz modal.");
      await modal.waitFor({ state: "detached" });
      console.log("  MyBiz modal closed.");
    }
  }

  /**
   * @tag CitySelection
   * Selects the origin (From) city.
   */
  async selectFromCity(fromOption: string) {
    console.log(` [CitySelection] Selecting From city: ${fromOption}`);

    await this.page.locator(`input[data-cy="fromCity"]`).click();
    await this.page.getByRole("option", { name: fromOption }).click();

    console.log(`  From city selected: ${fromOption}`);
  }

  /**
   * @tag CitySelection
   * Selects the destination (To) city.
   */
  async selectToCity(toOption: string) {
    console.log(` [CitySelection] Selecting To city: ${toOption}`);

    await this.page.locator(`input[data-cy="toCity"]`).click();
    await this.page.getByRole("option", { name: toOption }).click();

    console.log(`  To city selected: ${toOption}`);
  }

  /**
   * @tag DateSelection
   * Selects the departure date (X days from today).
   */
  async selectDepartDate(daysFromToday: number) {
    const dateLabel = getFormattedDate(daysFromToday);
    console.log(` [DateSelection] Selecting departure date: ${dateLabel} (${daysFromToday} days from today)`);

    await this.page.getByRole("gridcell", { name: dateLabel }).click();
    await this.page.mouse.click(0, 0);

    console.log("  Departure date selected.");
  }

  /**
   * @tag DateSelection
   * Selects the return date (Y days from today).
   */
  async selectReturnDate(daysFromToday: number) {
    const dateLabel = getFormattedDate(daysFromToday);
    console.log(` [DateSelection] Selecting return date: ${dateLabel} (${daysFromToday} days from today)`);

    await this.page.getByText("ReturnTap to add a return").click();
    await this.page.getByRole("gridcell", { name: dateLabel }).click();

    console.log("  Return date selected.");
  }

  /**
   * @tag FareSelection
   * Selects a fare type (Regular Fare, Armed Forces, etc.).
   */
  async selectFareType(fareType: string) {
    console.log(` [FareSelection] Selecting fare type: ${fareType}`);
    await this.page.getByText(fareType, { exact: true }).click();
    console.log(`  Fare type selected: ${fareType}`);
  }

  /**
   * @tag Validation
   * Verifies the Search button is visible and enabled.
   */
  async verifySearchButton() {
    console.log(" [Validation] Verifying Search button visibility and state...");

    await expect(this.searchBtn).toBeVisible();
    await expect(this.searchBtn).toBeEnabled();

    console.log("  Search button is visible and enabled.");
  }
}
