
package com.varunsai.student_management;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI studentManagementOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("Student Management REST API")
                        .description(
                                "REST API for managing student records, "
                                + "departments, courses, addresses, "
                                + "pagination, sorting and academic data. "
                                + "Includes CRUD operations and validation."
                        )
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Student Management API Support")
                                .email("support@studentmanagement.com"))
                        .license(new License()
                                .name("Apache 2.0")
                                .url("https://www.apache.org/licenses/LICENSE-2.0")));
    }
}
