package com.aman.app.ui.dashboard

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * Unit tests for the dashboard feature list.
 * These run on the JVM (no device or emulator needed).
 */
class DashboardViewModelTest {

    @Test
    fun `dashboard exposes four features`() {
        val viewModel = DashboardViewModel()
        assertEquals(4, viewModel.features.value.size)
    }

    @Test
    fun `feature ids are unique`() {
        val ids = defaultFeatures().map { it.id }
        assertEquals(ids.size, ids.toSet().size)
    }

    @Test
    fun `feature routes are unique`() {
        val routes = defaultFeatures().map { it.route }
        assertEquals(routes.size, routes.toSet().size)
    }

    @Test
    fun `all expected features are present`() {
        val ids = defaultFeatures().map { it.id }.toSet()
        assertTrue(ids.containsAll(setOf("alarm", "camera", "vault", "wifi")))
    }
}
