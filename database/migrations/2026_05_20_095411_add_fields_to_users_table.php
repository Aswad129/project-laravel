<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
   public function up(): void
{
    Schema::table('users', function (Blueprint $table) {
        $table->string('username')->unique()->after('name');
        $table->string('no_hp')->nullable()->after('username');
        $table->enum('role', ['penjual', 'pembeli'])->default('pembeli')->after('no_hp');
        $table->string('reset_code')->nullable()->after('role');
        $table->timestamp('reset_code_expires_at')->nullable()->after('reset_code');
    });
}

public function down(): void
{
    Schema::table('users', function (Blueprint $table) {
        $table->dropColumn(['username', 'no_hp', 'role', 'reset_code', 'reset_code_expires_at']);
    });
}
};
