Feature: OrangeHRM Login Functionality

  Scenario: Valid Login
    Given User launch OrangeHRM application
    When User enter username "Admin"
    And User enter password "admin123"
    And User click login Button
    